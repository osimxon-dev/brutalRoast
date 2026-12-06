import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const getCurrentUser = vi.hoisted(() => vi.fn());
vi.mock("@/lib/supabase/auth-server", () => ({ getCurrentUser }));

import { MODELS } from "@/lib/models";
import { resolveProvider, selectableModels, selectableModelSlugs } from "@/lib/providers";
import { POST } from "@/app/api/roast/route";

describe("resolveProvider", () => {
  it("uses the default Gemini provider when no model is sent", () => {
    const provider = resolveProvider();
    expect(provider?.name).toBe("gemini");
    expect(provider?.apiId).toBe("gemini-3.5-flash-lite");
  });

  it("accepts the live, registered slug", () => {
    expect(resolveProvider("gemini-3-5-flash-lite")?.name).toBe("gemini");
  });

  it.each([
    ["listed but not connected", "claude-sonnet-5-5"],
    ["the old live slug, now not connected", "gemini-2-5-flash"],
    ["unknown", "no-such-model"],
    ["an uncensored variant", "deepseek-v3-uncensored"],
    ["a prototype key", "__proto__"],
    ["a prototype key", "toString"],
  ])("rejects a slug that is %s (%s)", (_why, slug) => {
    expect(resolveProvider(slug)).toBeNull();
  });

  it("gives the roast form only allowed models, labelled with their name from lib/models.ts", () => {
    expect(selectableModels()).toEqual([{ slug: "gemini-3-5-flash-lite", label: "Gemini 3.5 Flash-Lite" }]);
    for (const { slug, label } of selectableModels()) {
      expect(label).toBe(MODELS.find((m) => m.slug === slug)?.name);
    }
  });

  it("only offers slugs that are live in lib/models.ts", () => {
    const slugs = selectableModelSlugs();
    expect(slugs).toEqual(["gemini-3-5-flash-lite"]);
    for (const slug of slugs) {
      expect(MODELS.find((m) => m.slug === slug)?.status).toBe("live");
    }
  });
});

function roastRequest(body: unknown) {
  return new Request("http://localhost/api/roast", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/roast model parameter", () => {
  beforeEach(() => {
    getCurrentUser.mockReset();
    getCurrentUser.mockResolvedValue({ id: "user-1", email: null });
  });

  it("returns 400 for a model that is not allowed", async () => {
    const res = await POST(roastRequest({ url: "https://example.com", model: "deepseek-v3-uncensored" }));

    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "This model is not available." });
  });

  it.each(["claude-sonnet-5-5", "gemini-2-5-flash"])("returns 400 for a model that is listed but not connected (%s)", async (model) => {
    const res = await POST(roastRequest({ url: "https://example.com", model }));

    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "This model is not available." });
  });

  it("falls back to the default Gemini provider when model is missing", async () => {
    const res = await POST(roastRequest({ url: "http://127.0.0.1/" }));

    expect(res.status).toBe(400);
    expect((await res.json()).error).not.toBe("This model is not available.");
  });

  it("still answers 401 first when the user is signed out", async () => {
    getCurrentUser.mockResolvedValue(null);

    const res = await POST(roastRequest({ url: "https://example.com", model: "no-such-model" }));

    expect(res.status).toBe(401);
  });

  it("keeps the address error for a missing url", async () => {
    const res = await POST(roastRequest({ model: "gemini-3-5-flash-lite" }));

    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "Enter your site address." });
  });

  it("lets an allowed model through to URL validation", async () => {
    const res = await POST(roastRequest({ url: "http://127.0.0.1/", model: "gemini-3-5-flash-lite" }));

    expect(res.status).toBe(400);
    expect((await res.json()).error).not.toBe("This model is not available.");
  });
});
