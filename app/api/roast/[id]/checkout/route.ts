import { NextResponse } from "next/server";
import { z } from "zod";
import { logMetric } from "@/lib/metric";
import { createRoastCheckout } from "@/lib/polar";
import { polarConfig } from "@/lib/polar-config";
import { readRoastResult } from "@/lib/roast-results";
import { getCurrentUser } from "@/lib/supabase/auth-server";

const headers = { "Cache-Control": "private, no-store" };
const roastId = z.uuid();

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status, headers });
}

/**
 * Roast egasi uchun Polar checkout yaratadi. Tekshiruv tartibi: sozlama (503), kirish (401),
 * id (400), roast (404), egasi (403), allaqachon to'langan (409), Polar (502).
 * success_url so'rov manzilidan olinadi: preview production'ga qaytmasligi uchun.
 */
export async function POST(request: Request, context: RouteContext<"/api/roast/[id]/checkout">) {
  const config = polarConfig();
  if (!config) return fail("Payments are not open yet.", 503);

  const { id } = await context.params;

  let user;
  try {
    user = await getCurrentUser();
  } catch {
    return fail("Unable to start the checkout right now.", 503);
  }
  if (!user) return fail("Sign in to unlock the full fix.", 401);
  if (!roastId.safeParse(id).success) return fail("Roast not found.", 400);

  let result;
  try {
    result = await readRoastResult(id, user.id);
  } catch {
    return fail("Unable to start the checkout right now.", 503);
  }
  if (result.status !== "ready") return fail("Roast not found.", 404);
  if (!result.isOwner) return fail("Only the person who ran this roast can unlock the full fix.", 403);
  if (result.roast.is_paid) return fail("This roast is already unlocked.", 409);

  const startedAt = Date.now();
  try {
    const url = await createRoastCheckout(config, {
      roastId: id,
      userId: user.id,
      email: user.email,
      origin: new URL(request.url).origin,
    });
    logMetric({ service: "polar", op: "checkout", status: "ok", durationMs: Date.now() - startedAt, roast_id: id });
    return NextResponse.json({ url }, { headers });
  } catch {
    logMetric({ service: "polar", op: "checkout", status: "error", durationMs: Date.now() - startedAt, roast_id: id });
    return fail("Couldn't open the checkout. Try again.", 502);
  }
}
