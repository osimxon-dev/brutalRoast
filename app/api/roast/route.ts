import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { assertPublicUrl } from "@/lib/validate-url";
import { scrapeSite } from "@/lib/microlink";
import { generateRoastWith } from "@/lib/roast-generate";
import { resolveProvider, selectableModelSlugs } from "@/lib/providers";
import { createServiceClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { isFlagged } from "@/lib/moderation";
import { persistRoast } from "@/lib/persist-roast";
import { getCurrentUser } from "@/lib/supabase/auth-server";

export const maxDuration = 120;

// model ixtiyoriy: yuborilmasa standart Gemini. Faqat ruxsat ro'yxatidagi (registry ∩ live) slug qabul qilinadi.
const bodySchema = z.object({ url: z.string(), model: z.enum(selectableModelSlugs()).optional() });
const MODEL_ERROR = "This model is not available.";

export async function POST(req: Request) {
  const requestId = randomUUID();
  // Sign up majburiy: login qilmagan so'rov roast yarata olmaydi.
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in to roast your site." }, { status: 401 });
  }

  const body = bodySchema.safeParse(await req.json().catch(() => null));
  if (!body.success) {
    const badModel = body.error.issues.some((i) => i.path[0] === "model");
    return NextResponse.json({ error: badModel ? MODEL_ERROR : "Enter your site address." }, { status: 400 });
  }
  const provider = resolveProvider(body.data.model);
  if (!provider) {
    return NextResponse.json({ error: MODEL_ERROR }, { status: 400 });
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
    // Foydalanuvchi bo'yicha limit (asosiy) + IP bo'yicha (bir odam ko'p akkaunt ochsa).
    for (const key of [`user:${user.id}`, `ip:${getClientIp(req)}`]) {
      const limit = await checkRateLimit(key);
      if (!limit.ok) {
        return NextResponse.json(
          { error: "Too many roasts. Try again later." },
          { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
        );
      }
    }
  } catch (e) {
    console.error("[roast] rate limit failed", e);
    return NextResponse.json({ error: "Service is temporarily unavailable." }, { status: 503 });
  }

  // id oldindan beriladi: qayta urinishda dublikat yozuv bo'lmasligi va metrikalarni bog'lash uchun.
  const id = randomUUID();
  const ctx = { requestId, roastId: id };

  let scraped;
  try {
    scraped = await scrapeSite(url, ctx);
  } catch (e) {
    console.error("[roast] scrape failed", url, e);
    return NextResponse.json({ error: "Could not open your site. Try again later." }, { status: 502 });
  }

  let ai;
  try {
    ai = await generateRoastWith(provider, url, scraped, ctx);
  } catch (e) {
    console.error("[roast] AI failed", url, e);
    return NextResponse.json({ error: "The AI could not roast your site. Please try again." }, { status: 500 });
  }

  const flagged = isFlagged(ai);
  if (flagged) console.warn("[roast] moderation flagged", url);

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
    return NextResponse.json({ error: "Could not save your roast.", request_id: requestId }, { status: 500 });
  }
  return NextResponse.json({ id });
}
