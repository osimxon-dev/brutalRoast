import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

// Registry'dagi va live bo'lgan yozuv nomida senzurasiz belgi bo'lsa ham, u rad etilishi kerak:
// faqat "registry'da yo'q" degan tuzilishga tayanmaslik uchun.
vi.mock("@/lib/models", () => ({
  MODELS: [{ slug: "gemini-3-5-flash-lite", name: "Gemini 3.5 Flash-Lite Uncensored", status: "live" }],
}));

import { isUncensoredModel, resolveProvider, selectableModelSlugs } from "@/lib/providers";

describe("uncensored guard", () => {
  it.each(["deepseek-v3-uncensored", "GLM-5.3 Uncensored", "UNCENSORED"])("matches %s", (text) => {
    expect(isUncensoredModel(text)).toBe(true);
  });

  it("does not match ordinary model names or missing values", () => {
    expect(isUncensoredModel("gemini-3-5-flash-lite", "Claude Sonnet 5.5", undefined)).toBe(false);
  });

  it("rejects a live, registered model whose name is an uncensored variant", () => {
    expect(resolveProvider("gemini-3-5-flash-lite")).toBeNull();
    expect(selectableModelSlugs()).toEqual([]);
  });
});
