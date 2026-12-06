import { describe, expect, it } from "vitest";
import { LANDING_EXAMPLE } from "@/lib/landing-example";

describe("landing example report", () => {
  it("is marked as a sample", () => {
    expect(LANDING_EXAMPLE.sample).toBe(true);
  });

  it("holds only the free part of a report", () => {
    expect(Object.keys(LANDING_EXAMPLE).sort()).toEqual(
      ["free_points", "host", "sample", "savage_summary", "score", "score_label"].sort(),
    );
    expect(JSON.stringify(LANDING_EXAMPLE)).not.toMatch(/paid_solution|actionable_fixes|rewritten_hero|value_props/);
  });

  it("has three free points with a title and a roast", () => {
    expect(LANDING_EXAMPLE.free_points).toHaveLength(3);
    for (const p of LANDING_EXAMPLE.free_points) {
      expect(p.title.trim()).not.toBe("");
      expect(p.roast.trim()).not.toBe("");
    }
  });

  it("has a score from 1 to 10 with one decimal", () => {
    expect(LANDING_EXAMPLE.score).toBeGreaterThanOrEqual(1);
    expect(LANDING_EXAMPLE.score).toBeLessThanOrEqual(10);
    expect(Math.abs(LANDING_EXAMPLE.score * 10 - Math.round(LANDING_EXAMPLE.score * 10))).toBeLessThan(1e-9);
  });
});
