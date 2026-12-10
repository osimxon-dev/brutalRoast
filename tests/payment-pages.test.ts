import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const read = (rel: string) => readFileSync(path.resolve(__dirname, "..", rel), "utf8");

// Sahifa matnlari paymentsEnabled() ga qarab o'zgaradi: ikkala variant ham manba kodida bo'lishi kerak.
describe("payment-dependent page copy", () => {
  const cases: Array<[string, string, string]> = [
    [
      "app/pricing/page.tsx",
      "The roast costs nothing. The full fix is a one-time $5 per roast.",
      "The roast costs nothing. The full fix is on its way, and it will be a one-time $5 per roast.",
    ],
    [
      "components/landing/pricing.tsx",
      "The roast costs nothing. The full fix is $5, once per roast.",
      "The roast costs nothing. The full fix is on its way.",
    ],
    [
      "app/roast/page.tsx",
      "The full fix, with rewritten copy, costs $5 once per roast.",
      "The full fix, with rewritten copy, is coming soon.",
    ],
  ];

  it.each(cases)("%s has the enabled and the disabled text", (file, enabled, disabled) => {
    const source = read(file);
    expect(source).toContain(enabled);
    expect(source).toContain(disabled);
    expect(source).toContain("paymentsEnabled");
  });

  it("describes /pricing the same way in both states", () => {
    expect(read("app/pricing/page.tsx")).toContain(
      "The roast is free with an account. The full fix is a one-time $5 per roast.",
    );
  });
});
