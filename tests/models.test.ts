import { describe, expect, it } from "vitest";
import { MODELS } from "@/lib/models";

describe("lib/models apiId", () => {
  it("gives every model an API ID that is unique", () => {
    const ids = MODELS.map((m) => m.apiId);
    expect(ids.every((id) => id.length > 0)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("writes Claude API IDs with a dot in the version, not a dash", () => {
    const claude = MODELS.filter((m) => m.vendor === "anthropic");
    expect(claude.length).toBeGreaterThan(0);
    for (const m of claude) expect(m.apiId).toMatch(/^claude-[a-z]+-\d+\.\d+$/);
  });

  it("keeps slugs URL-safe (no dots), separate from the API ID", () => {
    for (const m of MODELS) expect(m.slug).toMatch(/^[a-z0-9-]+$/);
  });
});
