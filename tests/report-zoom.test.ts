import { describe, expect, it } from "vitest";
import { zoomFrame } from "@/lib/report-zoom";

const opts = { minScale: 0.62, score: 4.2 };

describe("zoomFrame", () => {
  it("starts small with the hero visible and the report hidden", () => {
    const f = zoomFrame(0, opts);
    expect(f.cardScale).toBeCloseTo(0.62);
    expect(f.heroOpacity).toBe(1);
    expect(f.scoreOpacity).toBe(0);
    expect(f.scoreValue).toBe(0);
    expect(f.points).toEqual([0, 0, 0]);
    expect(f.lockedOpacity).toBe(0);
    expect(f.contentShift).toBe(0);
  });

  it("is full size with the hero gone at 0.35", () => {
    const f = zoomFrame(0.35, opts);
    expect(f.cardScale).toBeCloseTo(1);
    expect(f.grow).toBeCloseTo(1);
    expect(f.heroOpacity).toBe(0);
  });

  it("shows the real score at 0.55, before the first point", () => {
    const f = zoomFrame(0.55, opts);
    expect(f.scoreValue).toBe(4.2);
    expect(f.scoreOpacity).toBe(1);
    expect(f.points[0]).toBe(0);
  });

  it("shows all three points at 0.80, before the locked part", () => {
    const f = zoomFrame(0.8, opts);
    expect(f.points).toEqual([1, 1, 1]);
    expect(f.lockedOpacity).toBe(0);
  });

  it("shows the locked part at the end", () => {
    const f = zoomFrame(1, opts);
    expect(f.lockedOpacity).toBe(1);
    expect(f.contentShift).toBe(1);
  });

  it("never goes backwards while scrolling down", () => {
    let prev = zoomFrame(0, opts);
    for (let i = 1; i <= 100; i++) {
      const f = zoomFrame(i / 100, opts);
      expect(f.cardScale).toBeGreaterThanOrEqual(prev.cardScale);
      expect(f.scoreValue).toBeGreaterThanOrEqual(prev.scoreValue);
      expect(f.lockedOpacity).toBeGreaterThanOrEqual(prev.lockedOpacity);
      f.points.forEach((v, k) => expect(v).toBeGreaterThanOrEqual(prev.points[k]));
      prev = f;
    }
  });

  it("clamps progress outside 0..1", () => {
    expect(zoomFrame(-1, opts)).toEqual(zoomFrame(0, opts));
    expect(zoomFrame(2, opts)).toEqual(zoomFrame(1, opts));
  });
});
