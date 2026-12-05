import { describe, expect, it } from "vitest";
import { checkHeadline } from "@/lib/buzzwords";

describe("checkHeadline", () => {
  it("finds buzzwords and phrases case-insensitively", () => {
    const r = checkHeadline("Revolutionizing the Future of Work with seamless AI-powered synergy");
    expect(r.buzzwords).toEqual(["revolutionizing", "future of work", "seamless", "ai-powered", "synergy"]);
    expect(r.verdict).toBe("Buzzword soup");
    expect(r.score).toBe(1.5);
  });

  it("keeps every character of the input across the pieces", () => {
    const input = "The all-in-one platform, now smarter.";
    const r = checkHeadline(input);
    expect(r.pieces.map((p) => p.text).join("")).toBe(input);
    // "smarter" is not "smart": whole words only.
    expect(r.buzzwords).toEqual(["all-in-one", "platform"]);
  });

  it("rewards a short, concrete headline", () => {
    const r = checkHeadline("Close your books in 2 days, not 10");
    expect(r.buzzwords).toEqual([]);
    expect(r.hasNumber).toBe(true);
    expect(r.score).toBe(10);
    expect(r.verdict).toBe("Concrete. Keep it");
  });

  it("scores an empty headline as zero", () => {
    const r = checkHeadline("   ");
    expect(r.score).toBe(0);
    expect(r.words).toBe(0);
    expect(r.verdict).toBe("Type a headline");
  });
});
