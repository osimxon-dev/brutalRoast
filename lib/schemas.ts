import { z } from "zod";
import type { RoastAIData } from "@/lib/types";

const text = z.string().trim().min(1);

export const roastAIDataSchema = z.object({
  score: z.number().min(1).max(10),
  score_label: text,
  savage_summary: text.max(400),
  free_points: z.array(z.object({ title: text, roast: text })).length(3),
  paid_solution: z.object({
    rewritten_hero: z.object({ headline: text, subheadline: text, cta_button: text }),
    value_props: z.tuple([text, text, text]),
    actionable_fixes: z.array(z.object({ area: text, problem: text, exact_fix: text })).length(7),
  }),
}) satisfies z.ZodType<RoastAIData>;
