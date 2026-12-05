import "server-only";
import type { RoastAIData } from "@/lib/types";
import type { ScrapeResult } from "@/lib/microlink";
import type { CallContext } from "@/lib/metric";
import { createGeminiProvider } from "@/lib/providers/gemini";
import { generateRoastWith } from "@/lib/roast-generate";

// Eski kirish nuqtasi: standart Gemini provayderi bilan roast. Mantiq lib/roast-generate.ts da,
// SDK chaqiriqi lib/providers/gemini.ts da.
export { RoastGenerationError } from "@/lib/roast-generate";

export function generateRoast(url: string, site: ScrapeResult, ctx: CallContext = {}): Promise<RoastAIData> {
  return generateRoastWith(createGeminiProvider(), url, site, ctx);
}
