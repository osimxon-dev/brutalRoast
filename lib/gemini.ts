import "server-only";
import { GoogleGenAI } from "@google/genai";
import { ROAST_SYSTEM_INSTRUCTION } from "@/lib/prompts/roast-system";
import { roastAIDataSchema } from "@/lib/schemas";
import type { RoastAIData } from "@/lib/types";
import type { ScrapeResult } from "@/lib/microlink";

const MODEL = "gemini-2.5-flash";
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

async function fetchScreenshot(url: string): Promise<{ data: string; mimeType: string } | null> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
    if (!res.ok) return null;
    const mimeType = res.headers.get("content-type")?.split(";")[0] ?? "image/png";
    if (!mimeType.startsWith("image/")) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length > MAX_IMAGE_BYTES) return null;
    return { data: buf.toString("base64"), mimeType };
  } catch {
    return null;
  }
}

function extractJson(raw: string): unknown {
  const cleaned = raw.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  return JSON.parse(cleaned);
}

export class RoastGenerationError extends Error {}

export async function generateRoast(url: string, site: ScrapeResult): Promise<RoastAIData> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new RoastGenerationError("GEMINI_API_KEY o'rnatilmagan");
  const ai = new GoogleGenAI({ apiKey });

  const image = site.screenshotUrl ? await fetchScreenshot(site.screenshotUrl) : null;
  const prompt = [
    `URL: ${url}`,
    `Title: ${site.title ?? "-"}`,
    `Meta description: ${site.description ?? "-"}`,
    `Page text (truncated):\n${site.text || "-"}`,
  ].join("\n");

  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: MODEL,
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }, ...(image ? [{ inlineData: image }] : [])],
          },
        ],
        config: {
          systemInstruction: ROAST_SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          temperature: 0.9,
        },
      });
      const parsed = roastAIDataSchema.parse(extractJson(response.text ?? ""));
      return { ...parsed, score: Math.round(parsed.score * 10) / 10 };
    } catch (e) {
      lastError = e;
      console.error(`[gemini] attempt ${attempt + 1} failed`, e);
    }
  }
  throw new RoastGenerationError(
    `AI javobi yaroqsiz: ${lastError instanceof Error ? lastError.message.slice(0, 200) : "noma'lum xato"}`,
  );
}
