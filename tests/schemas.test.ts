import { describe, expect, it } from "vitest";
import { roastAIDataSchema } from "@/lib/schemas";

const fix = (n: number) => ({ area: `Area ${n}`, problem: "p", exact_fix: "f" });

function valid() {
  return {
    score: 4.5,
    score_label: "Needs work",
    savage_summary: "Bad. Really bad.",
    free_points: [1, 2, 3].map((n) => ({ title: `t${n}`, roast: `r${n}` })),
    paid_solution: {
      rewritten_hero: { headline: "h", subheadline: "s", cta_button: "c" },
      value_props: ["a", "b", "c"],
      actionable_fixes: [1, 2, 3, 4, 5, 6, 7].map(fix),
    },
  };
}

describe("roastAIDataSchema", () => {
  it("accepts a valid payload", () => {
    expect(roastAIDataSchema.safeParse(valid()).success).toBe(true);
  });

  it("requires exactly 3 free points", () => {
    const d = valid();
    d.free_points = d.free_points.slice(0, 2);
    expect(roastAIDataSchema.safeParse(d).success).toBe(false);
    d.free_points = [...d.free_points, ...d.free_points];
    expect(roastAIDataSchema.safeParse(d).success).toBe(false);
  });

  it("requires exactly 7 fixes", () => {
    const d = valid();
    d.paid_solution.actionable_fixes = d.paid_solution.actionable_fixes.slice(0, 6);
    expect(roastAIDataSchema.safeParse(d).success).toBe(false);
  });

  it("requires exactly 3 value props", () => {
    const d = valid() as unknown as { paid_solution: { value_props: string[] } };
    d.paid_solution.value_props = ["a", "b"];
    expect(roastAIDataSchema.safeParse(d).success).toBe(false);
  });

  it("keeps score within 1-10", () => {
    expect(roastAIDataSchema.safeParse({ ...valid(), score: 0.9 }).success).toBe(false);
    expect(roastAIDataSchema.safeParse({ ...valid(), score: 10.1 }).success).toBe(false);
  });
});
