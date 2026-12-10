import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { PricingPlans } from "@/components/pricing-plans";
import { ROAST_SYSTEM_INSTRUCTION } from "@/lib/prompts/roast-system";

function stubKeys() {
  vi.stubEnv("POLAR_ACCESS_TOKEN", "token");
  vi.stubEnv("POLAR_WEBHOOK_SECRET", "secret");
  vi.stubEnv("POLAR_PRODUCT_ID", "product");
  vi.stubEnv("POLAR_SERVER", "sandbox");
  vi.stubEnv("VERCEL_ENV", "preview");
}

function clearKeys() {
  for (const name of ["POLAR_ACCESS_TOKEN", "POLAR_WEBHOOK_SECRET", "POLAR_PRODUCT_ID", "POLAR_SERVER"]) {
    vi.stubEnv(name, "");
  }
}

afterEach(() => vi.unstubAllEnvs());

describe("pricing card", () => {
  it("says Coming soon while payments are off", () => {
    clearKeys();
    const html = renderToStaticMarkup(createElement(PricingPlans));
    expect(html).toContain("Coming soon");
    expect(html).toContain("Payments are not live yet. The free roast works today.");
    expect(html).not.toContain("Full refund within 14 days");
  });

  it("drops the badge and points to the report once payments are on", () => {
    stubKeys();
    const html = renderToStaticMarkup(createElement(PricingPlans));
    expect(html).not.toContain("Coming soon");
    expect(html).toContain("Unlock it from the report of any roast you run. Full refund within 14 days.");
    expect(html).not.toContain("Payments are not live yet");
  });
});

describe("prompt", () => {
  it("forbids inventing proof and asks for square-bracket placeholders", () => {
    expect(ROAST_SYSTEM_INSTRUCTION).toContain("Never invent proof in paid_solution");
    expect(ROAST_SYSTEM_INSTRUCTION).toContain("[customer quote]");
    expect(ROAST_SYSTEM_INSTRUCTION).toContain("[number of customers]");
  });
});
