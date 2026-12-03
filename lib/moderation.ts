import type { RoastAIData } from "@/lib/types";

// Sayt egasini emas, saytni roast qilish kerak: haqorat/nafrat so'zlari chiqsa, roast yashiriladi.
const BLOCKLIST = [
  /\bn[i1]gg(?:er|a)s?\b/i,
  /\bf[a4]gg?(?:ot)?s?\b/i,
  /\bretard(?:ed)?s?\b/i,
  /\bk[iy]ke?s?\b/i,
  /\bsp[i1]cs?\b/i,
  /\btr[a4]nn(?:y|ies)\b/i,
  /\bkill (?:yourself|yourselves)\b/i,
  /\bkys\b/i,
  /\bnazi scum\b/i,
];

function collectText(data: RoastAIData): string {
  const { rewritten_hero: h, value_props, actionable_fixes } = data.paid_solution;
  return [
    data.score_label,
    data.savage_summary,
    ...data.free_points.flatMap((p) => [p.title, p.roast]),
    h.headline,
    h.subheadline,
    h.cta_button,
    ...value_props,
    ...actionable_fixes.flatMap((f) => [f.area, f.problem, f.exact_fix]),
  ].join("\n");
}

export function isFlagged(data: RoastAIData): boolean {
  const text = collectText(data);
  return BLOCKLIST.some((re) => re.test(text));
}
