import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { MODELS } from "@/lib/models";
import { resolveProvider, selectableModelSlugs } from "@/lib/providers";
import { GEMINI_MODEL } from "@/lib/providers/gemini";

describe("registry uses apiId from lib/models.ts", () => {
  it("sends each selectable model the apiId written in lib/models.ts", () => {
    const slugs = selectableModelSlugs();
    expect(slugs.length).toBeGreaterThan(0);
    for (const slug of slugs) {
      const model = MODELS.find((m) => m.slug === slug);
      expect(resolveProvider(slug)?.apiId).toBe(model?.apiId);
    }
  });

  it("calls the same model whether or not the form sends a model", () => {
    const fallback = resolveProvider()?.apiId;
    expect(fallback).toBe(GEMINI_MODEL);
    for (const slug of selectableModelSlugs()) {
      if (resolveProvider(slug)?.name === "gemini") expect(resolveProvider(slug)?.apiId).toBe(fallback);
    }
  });
});
