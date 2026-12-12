import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { PaywallState } from "@/lib/paywall";
import type { PaidSolution } from "@/lib/types";

vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: () => {} }) }));

import { FullFix } from "@/app/roast/[id]/full-fix";

const ID = "11111111-1111-4111-8111-111111111111";

const solution: PaidSolution = {
  rewritten_hero: {
    headline: "SECRET-HEADLINE",
    subheadline: "SECRET-SUBHEADLINE",
    cta_button: "SECRET-CTA",
  },
  value_props: ["SECRET-PROP-1", "SECRET-PROP-2", "SECRET-PROP-3"],
  actionable_fixes: Array.from({ length: 7 }, (_, i) => ({
    area: `SECRET-AREA-${i + 1}`,
    problem: `SECRET-PROBLEM-${i + 1}`,
    exact_fix: `SECRET-FIX-${i + 1}`,
  })),
};

const secrets = [
  "SECRET-HEADLINE",
  "SECRET-SUBHEADLINE",
  "SECRET-CTA",
  "SECRET-PROP-1",
  "SECRET-AREA-1",
  "SECRET-PROBLEM-7",
  "SECRET-FIX-7",
];

function render(state: PaywallState, withSolution: PaidSolution | null) {
  return renderToStaticMarkup(createElement(FullFix, { state, roastId: ID, solution: withSolution }));
}

const copy: Array<[PaywallState, string[]]> = [
  ["coming-soon", ["The full fix", "Coming soon", "See what it includes", "Rewritten hero", "3 value props", "7 fixes"]],
  [
    "unlock",
    [
      "Unlock for $5",
      "One-time payment. Full refund within 14 days. Checkout by Polar.",
      "Rewritten hero",
      "3 value props",
      "7 fixes",
    ],
  ],
  ["not-owner", ["Only the person who ran this roast can unlock the full fix.", "Rewritten hero"]],
  ["signed-out", ["Ran this roast? Sign in to unlock the full fix.", 'href="/login?next=%2Froast%2F', "Sign in"]],
  [
    "confirming",
    ["Confirming your payment", "This usually takes a few seconds. The full fix opens here on its own.", 'role="status"'],
  ],
];

describe("FullFix", () => {
  it.each(copy)("%s shows its copy", (state, expected) => {
    const html = render(state, null);
    for (const text of expected) expect(html).toContain(text);
  });

  it.each(["coming-soon", "unlock", "not-owner", "signed-out", "confirming"] as const)(
    "%s shows none of the paid text, even when handed a solution",
    (state) => {
      const html = render(state, solution);
      for (const secret of secrets) expect(html).not.toContain(secret);
    },
  );

  it("unlocked shows the hero, 3 value props and all 7 fixes", () => {
    const html = render("unlocked", solution);
    expect(html).toContain("Unlocked");
    for (const text of ["SECRET-HEADLINE", "SECRET-SUBHEADLINE", "SECRET-CTA", "Copy hero"]) {
      expect(html).toContain(text);
    }
    for (let i = 1; i <= 3; i++) expect(html).toContain(`SECRET-PROP-${i}`);
    for (let i = 1; i <= 7; i++) {
      expect(html).toContain(`SECRET-AREA-${i}`);
      expect(html).toContain(`SECRET-PROBLEM-${i}`);
      expect(html).toContain(`SECRET-FIX-${i}`);
    }
  });

  it("unlocked without a solution falls back to a lock, not an empty fix", () => {
    const html = render("unlocked", null);
    expect(html).not.toContain("Copy hero");
  });

  it("resets the checkout button when the page comes back from the bfcache", () => {
    const source = readFileSync(path.resolve(__dirname, "../app/roast/[id]/unlock-button.tsx"), "utf8");
    expect(source).toContain("pageshow");
  });
});
