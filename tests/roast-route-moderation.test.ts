import { beforeEach, describe, expect, it, vi } from "vitest";
import type { RoastAIData } from "@/lib/types";

vi.mock("server-only", () => ({}));

// Route'ning tashqi qismlari almashtiriladi: tekshiruv faqat moderatsiya natijasi
// saqlanadigan qatorga to'g'ri yozilishiga qaratilgan (D3).
const mocks = vi.hoisted(() => ({
  getCurrentUser: vi.fn(),
  generateRoastWith: vi.fn(),
  persistRoast: vi.fn(),
}));

vi.mock("@/lib/supabase/auth-server", () => ({ getCurrentUser: mocks.getCurrentUser }));
vi.mock("@/lib/validate-url", () => ({ assertPublicUrl: async (u: string) => u }));
vi.mock("@/lib/rate-limit", () => ({ checkRateLimit: async () => ({ ok: true }), getClientIp: () => "203.0.113.7" }));
vi.mock("@/lib/microlink", () => ({
  scrapeSite: async () => ({ screenshotUrl: "https://cdn.example/shot.png", title: "t", description: "d", text: "x" }),
}));
vi.mock("@/lib/providers", () => ({
  selectableModelSlugs: () => ["gemini-2-5-flash"],
  resolveProvider: () => ({ name: "gemini", apiId: "test-model" }),
}));
vi.mock("@/lib/roast-generate", () => ({ generateRoastWith: mocks.generateRoastWith }));
vi.mock("@/lib/persist-roast", () => ({ persistRoast: mocks.persistRoast }));
vi.mock("@/lib/supabase/server", () => {
  // Kesh so'rovi: tayyor roast yo'q.
  const chain: Record<string, unknown> = {};
  for (const m of ["select", "eq", "not", "gte", "order", "limit"]) chain[m] = () => chain;
  chain.maybeSingle = async () => ({ data: null, error: null });
  return { createServiceClient: () => ({ from: () => chain }) };
});

import { POST } from "@/app/api/roast/route";

function aiData(summary: string): RoastAIData {
  return {
    score: 3.4,
    score_label: "Meh",
    savage_summary: summary,
    free_points: [1, 2, 3].map((n) => ({ title: `t${n}`, roast: `r${n}` })),
    paid_solution: {
      rewritten_hero: { headline: "h", subheadline: "s", cta_button: "c" },
      value_props: ["a", "b", "c"],
      actionable_fixes: Array.from({ length: 7 }, () => ({ area: "a", problem: "p", exact_fix: "f" })),
    },
  };
}

function roastRequest() {
  return new Request("http://localhost/api/roast", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ url: "https://example.com/" }),
  });
}

describe("POST /api/roast moderation", () => {
  beforeEach(() => {
    mocks.getCurrentUser.mockReset().mockResolvedValue({ id: "user-1", email: null });
    mocks.generateRoastWith.mockReset();
    mocks.persistRoast.mockReset().mockResolvedValue({ ok: true });
  });

  it("saves abusive AI output with flagged = true", async () => {
    mocks.generateRoastWith.mockResolvedValue(aiData("kys, you retard"));

    const res = await POST(roastRequest());

    expect(res.status).toBe(200);
    expect(mocks.persistRoast).toHaveBeenCalledTimes(1);
    expect(mocks.persistRoast.mock.calls[0][1]).toMatchObject({ flagged: true, user_id: "user-1" });
  });

  it("saves a normal roast with flagged = false", async () => {
    mocks.generateRoastWith.mockResolvedValue(aiData("Your hero says nothing and the CTA hides."));

    const res = await POST(roastRequest());

    expect(res.status).toBe(200);
    expect(mocks.persistRoast.mock.calls[0][1]).toMatchObject({ flagged: false });
  });
});
