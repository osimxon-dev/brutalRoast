import { describe, expect, it } from "vitest";
import { FAQ_GROUPS, homeFaq } from "@/lib/faq";
import { GUIDES } from "@/lib/guides";
import { PRIVACY, TERMS } from "@/lib/legal";
import { CHANGELOG } from "@/lib/changelog";

describe("FAQ", () => {
  it("keeps the homepage FAQ word for word", () => {
    expect(homeFaq().map((i) => i.q)).toEqual([
      "Is the roast free?",
      "Why do I need an account?",
      "What does the full fix include?",
      "Which pages can you roast?",
      "Which model reads my page?",
      "How accurate is it?",
    ]);
  });

  it("groups the full FAQ without promising deletion", () => {
    expect(FAQ_GROUPS.map((g) => g.title)).toEqual(["The roast", "Account and limits", "Privacy", "Payments"]);
    const qs = FAQ_GROUPS.flatMap((g) => g.items.map((i) => i.q));
    expect(new Set(qs).size).toBe(qs.length);
    expect(qs).toEqual(
      expect.arrayContaining([
        "Who can see my report?",
        "Can I sign in with Google?",
        "What do you store?",
        "How do I buy the full fix?",
        "Can I get a refund?",
        "Who handles the payment?",
      ]),
    );
    expect(qs.join(" ")).not.toMatch(/delete/i);
  });

  it("explains payments, the refund and Polar in the FAQ", () => {
    const text = JSON.stringify(FAQ_GROUPS);
    expect(text).toContain("Polar");
    expect(text).toContain("14 days");
    expect(text).not.toContain("Lemon Squeezy");
    expect(text).not.toContain("It is not available yet");
  });
});

describe("guides", () => {
  it("has the four guides", () => {
    expect(GUIDES.map((g) => g.slug)).toEqual(["above-the-fold", "headlines", "calls-to-action", "social-proof"]);
    expect(GUIDES.map((g) => g.title)).toEqual([
      "The first screen",
      "Headlines that say what you do",
      "Calls to action people click",
      "Social proof that earns trust",
    ]);
    expect(GUIDES.map((g) => g.short)).toEqual(["The first screen", "Headlines", "Calls to action", "Social proof"]);
    for (const g of GUIDES) {
      expect(g.sections.length).toBeGreaterThanOrEqual(3);
      expect(g.checklist.length).toBeGreaterThanOrEqual(5);
      expect(g.checklist.length).toBeLessThanOrEqual(7);
      expect(JSON.stringify(g).split(/\s+/).length).toBeGreaterThanOrEqual(450);
    }
  });

  it("makes no claims it cannot back", () => {
    expect(JSON.stringify(GUIDES)).not.toMatch(/\d\s?%|studies show|research shows|according to|\bproven\b/i);
  });
});

describe("legal and changelog", () => {
  it("privacy describes what the code does, with no contact yet", () => {
    expect(PRIVACY.map((s) => s.heading)).toEqual([
      "What we collect",
      "How we use it",
      "Services that process it",
      "What is public",
      "Cookies",
      "How long we keep it",
      "Your choices",
      "Changes",
    ]);
    const text = JSON.stringify(PRIVACY);
    for (const name of ["Supabase", "Microlink", "Gemini", "Vercel", "Polar"]) expect(text).toContain(name);
    expect(text).not.toMatch(/@|\d+\s+days/);
    expect(text).not.toContain("Lemon Squeezy");
    expect(text).toContain("Microlink and Polar call");
  });

  it("terms describe the payment, the Polar reseller and the 14 day refund", () => {
    const payments = JSON.stringify(TERMS.find((s) => s.heading === "Payments"));
    expect(payments).toContain("Polar");
    expect(payments).toContain("14 days");
    expect(JSON.stringify(TERMS)).not.toContain("Lemon Squeezy");
  });

  it("terms have no contact section yet", () => {
    expect(TERMS.map((s) => s.heading)).toEqual([
      "Using BrutalRoast",
      "Your account",
      "Fair use",
      "Reports are opinions",
      "Your content",
      "Shared links",
      "Payments",
      "Changes to the service",
      "Changes to these terms",
    ]);
  });

  it("lists changes newest first", () => {
    const dates = CHANGELOG.map((e) => e.date);
    expect(dates[0]).toBe("2026-12-10");
    expect(dates.at(-1)).toBe("2026-12-02");
    expect([...dates].sort().reverse()).toEqual(dates);
    expect(new Set(dates).size).toBe(dates.length);
    for (const e of CHANGELOG) expect(e.items.length).toBeGreaterThan(0);
  });
});
