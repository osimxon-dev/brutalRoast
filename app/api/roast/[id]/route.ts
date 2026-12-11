import { NextResponse } from "next/server";
import { readRoastResult } from "@/lib/roast-results";
import { getCurrentUser } from "@/lib/supabase/auth-server";

const headers = { "Cache-Control": "private, no-store" };

export async function GET(_request: Request, context: RouteContext<"/api/roast/[id]">) {
  const { id } = await context.params;

  try {
    const user = await getCurrentUser();
    const result = await readRoastResult(id, user?.id ?? null);

    if (result.status === "ready") {
      const { is_paid, ...publicRoast } = result.roast;
      const roast = result.isOwner ? { ...publicRoast, is_paid } : publicRoast;
      return NextResponse.json(roast, { headers });
    }

    if (result.status === "incomplete") {
      return NextResponse.json(
        { error: "This roast has no report yet." },
        { status: 409, headers },
      );
    }

    return NextResponse.json({ error: "Roast not found." }, { status: 404, headers });
  } catch {
    return NextResponse.json(
      { error: "Unable to load this roast right now." },
      { status: 503, headers },
    );
  }
}
