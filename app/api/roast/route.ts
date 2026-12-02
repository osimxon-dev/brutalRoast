import { NextResponse } from "next/server";
import { z } from "zod";
import { assertPublicUrl } from "@/lib/validate-url";
import { scrapeSite } from "@/lib/microlink";
import { generateRoast } from "@/lib/gemini";
import { createServiceClient } from "@/lib/supabase/server";

export const maxDuration = 120;

const bodySchema = z.object({ url: z.string() });

export async function POST(req: Request) {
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

  let scraped;
  try {
    scraped = await scrapeSite(url);
  } catch (e) {
    console.error("[roast] scrape failed", url, e);
    return NextResponse.json({ error: "Saytni o'qib bo'lmadi. Keyinroq urinib ko'ring." }, { status: 502 });
  }

  let ai;
  try {
    ai = await generateRoast(url, scraped);
  } catch (e) {
    console.error("[roast] AI failed", url, e);
    return NextResponse.json(
      { error: "AI roast yarata olmadi. Iltimos, qayta urinib ko'ring." },
      { status: 500 },
    );
  }

  const { data, error } = await createServiceClient()
    .from("roasts")
    .insert({ url, screenshot_url: scraped.screenshotUrl, score: ai.score, ai_data: ai })
    .select("id")
    .single();
  if (error || !data) {
    console.error("[roast] insert failed", error);
    return NextResponse.json({ error: "Saqlashda xato" }, { status: 500 });
  }
  return NextResponse.json({ id: data.id });
}
