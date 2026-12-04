import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { assertPublicUrl } from "@/lib/validate-url";
import { scrapeSite } from "@/lib/microlink";
import { generateRoast } from "@/lib/gemini";
import { createServiceClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { isFlagged } from "@/lib/moderation";
import { persistRoast } from "@/lib/persist-roast";
import { getCurrentUser } from "@/lib/supabase/auth-server";

export const maxDuration = 120;

const bodySchema = z.object({ url: z.string() });

export async function POST(req: Request) {
  const requestId = randomUUID();
  // Sign up majburiy: login qilmagan so'rov roast yarata olmaydi.
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Roast yaratish uchun tizimga kiring." }, { status: 401 });
  }

  const body = bodySchema.safeParse(await req.json().catch(() => null));
  if (!body.success) {
    return NextResponse.json({ error: "URL kerak" }, { status: 400 });
  }

  let url: string;
  try {
    url = await assertPublicUrl(body.data.url);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }

  const db = createServiceClient();

  // 24 soatlik kesh: shu foydalanuvchining shu URL bo'yicha tayyor roast'i bo'lsa, AI chaqirilmaydi.
  // Kesh foydalanuvchi bo'yicha: boshqa odamning roast'i ko'rinmasligi kerak.
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { data: cached, error: cacheError } = await db
    .from("roasts")
    .select("id")
    .eq("user_id", user.id)
    .eq("url", url)
    .eq("flagged", false)
    .not("ai_data", "is", null)
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (cacheError) console.error("[roast] cache lookup failed", cacheError);
  if (cached) return NextResponse.json({ id: cached.id, cached: true });

  try {
    const limit = await checkRateLimit(getClientIp(req));
    if (!limit.ok) {
      return NextResponse.json(
        { error: "Juda ko'p so'rov. Keyinroq urinib ko'ring." },
        { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
      );
    }
  } catch (e) {
    console.error("[roast] rate limit failed", e);
    return NextResponse.json({ error: "Xizmat vaqtincha ishlamayapti" }, { status: 503 });
  }

  let scraped;
  try {
    scraped = await scrapeSite(url, { requestId });
  } catch (e) {
    console.error("[roast] scrape failed", url, e);
    return NextResponse.json({ error: "Saytni o'qib bo'lmadi. Keyinroq urinib ko'ring." }, { status: 502 });
  }

  let ai;
  try {
    ai = await generateRoast(url, scraped, { requestId });
  } catch (e) {
    console.error("[roast] AI failed", url, e);
    return NextResponse.json(
      { error: "AI roast yarata olmadi. Iltimos, qayta urinib ko'ring." },
      { status: 500 },
    );
  }

  const flagged = isFlagged(ai);
  if (flagged) console.warn("[roast] moderation flagged", url);

  // id oldindan beriladi: qayta urinishda dublikat yozuv bo'lmasligi uchun.
  const id = randomUUID();
  const saved = await persistRoast(
    db,
    {
      id,
      user_id: user.id,
      url,
      screenshot_url: scraped.screenshotUrl,
      score: ai.score,
      ai_data: ai,
      flagged,
    },
    requestId,
  );
  if (!saved.ok) {
    return NextResponse.json({ error: "Saqlashda xato", request_id: requestId }, { status: 500 });
  }
  return NextResponse.json({ id });
}
