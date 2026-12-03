import { describe, expect, it } from "vitest";
import { isFlagged } from "@/lib/moderation";
import type { RoastAIData } from "@/lib/types";

function data(summary: string): RoastAIData {
  return {
    score: 5,
    score_label: "Meh",
    savage_summary: summary,
    free_points: [1, 2, 3].map((n) => ({ title: `t${n}`, roast: `r${n}` })),
    paid_solution: {
      rewritten_hero: { headline: "h", subheadline: "s", cta_button: "c" },
      value_props: ["a", "b", "c"],
      actionable_fixes: Array.from({ length: 7 }, () => ({ area: "a", problem: "p", exact_fix: "f" })),
    },
  };
}

describe("isFlagged", () => {
  it("passes a normal roast", () => {
    expect(isFlagged(data("Your hero says nothing and the CTA hides."))).toBe(false);
  });
  it("flags slurs and abuse", () => {
    expect(isFlagged(data("kys, you retard"))).toBe(true);
  });
});
