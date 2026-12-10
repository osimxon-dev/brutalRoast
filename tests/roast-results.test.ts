import { beforeEach, describe, expect, it, vi } from "vitest";

// "server-only" va React cache() Node testida kerak emas; Supabase'ni fake bilan almashtiramiz.
vi.mock("server-only", () => ({}));
vi.mock("react", () => ({ cache: <T>(fn: T) => fn }));

const maybeSingle = vi.fn();
vi.mock("@/lib/supabase/server", () => ({
  createServiceClient: () => ({
    from: () => ({ select: () => ({ eq: () => ({ maybeSingle }) }) }),
  }),
}));

import { readRoastResult } from "@/lib/roast-results";

const ID = "11111111-1111-4111-8111-111111111111";
const OWNER = "22222222-2222-4222-8222-222222222222";
const STRANGER = "33333333-3333-4333-8333-333333333333";

const aiData = {
  score: 4.2,
  score_label: "Needs work",
  savage_summary: "A summary.",
  free_points: [
    { title: "One", roast: "First." },
    { title: "Two", roast: "Second." },
    { title: "Three", roast: "Third." },
  ],
  paid_solution: {
    rewritten_hero: { headline: "H", subheadline: "S", cta_button: "Go" },
    value_props: ["a", "b", "c"],
    actionable_fixes: Array.from({ length: 7 }, (_, i) => ({
      area: `area${i}`,
      problem: "p",
      exact_fix: "f",
    })),
  },
};

function row(overrides: Record<string, unknown> = {}) {
  return {
    id: ID,
    url: "https://example.com/",
    screenshot_url: null,
    ai_data: aiData,
    is_paid: false,
    flagged: false,
    user_id: OWNER,
    ...overrides,
  };
}

beforeEach(() => maybeSingle.mockReset());

describe("readRoastResult", () => {
  it("treats a malformed id as missing without querying the database", async () => {
    expect(await readRoastResult("not-a-uuid", OWNER)).toEqual({ status: "missing" });
    expect(maybeSingle).not.toHaveBeenCalled();
  });

  it("returns missing for an unknown or flagged roast", async () => {
    maybeSingle.mockResolvedValueOnce({ data: null, error: null });
    expect(await readRoastResult(ID, OWNER)).toEqual({ status: "missing" });

    maybeSingle.mockResolvedValueOnce({ data: row({ flagged: true }), error: null });
    expect(await readRoastResult(ID, OWNER)).toEqual({ status: "missing" });
  });

  it("returns incomplete when the roast has no AI data", async () => {
    maybeSingle.mockResolvedValueOnce({ data: row({ ai_data: null }), error: null });
    expect(await readRoastResult(ID, OWNER)).toEqual({ status: "incomplete" });
  });

  it("shows the free part to anyone with the link, including anonymous viewers", async () => {
    maybeSingle.mockResolvedValue({ data: row(), error: null });
    for (const viewer of [null, STRANGER, OWNER]) {
      const result = await readRoastResult(ID, viewer);
      expect(result.status).toBe("ready");
      if (result.status === "ready") {
        expect(result.roast.score).toBe(4.2);
        expect(result.roast.free_points).toHaveLength(3);
      }
    }
  });

  it("never returns paid_solution while is_paid is false, even to the owner", async () => {
    maybeSingle.mockResolvedValue({ data: row({ is_paid: false }), error: null });
    const result = await readRoastResult(ID, OWNER);
    expect(result.status === "ready" && result.roast.paid_solution).toBeNull();
  });

  it("returns paid_solution only to the owner of a paid roast", async () => {
    maybeSingle.mockResolvedValue({ data: row({ is_paid: true }), error: null });

    const owner = await readRoastResult(ID, OWNER);
    expect(owner.status === "ready" && owner.roast.paid_solution?.value_props).toEqual(["a", "b", "c"]);

    for (const viewer of [null, STRANGER]) {
      const other = await readRoastResult(ID, viewer);
      expect(other.status).toBe("ready");
      expect(other.status === "ready" && other.roast.paid_solution).toBeNull();
    }
  });

  it("reports ownership: true for the owner, false for a stranger and for no viewer", async () => {
    maybeSingle.mockResolvedValue({ data: row(), error: null });
    const owners: Array<[string | null, boolean]> = [
      [OWNER, true],
      [STRANGER, false],
      [null, false],
    ];
    for (const [viewer, expected] of owners) {
      const result = await readRoastResult(ID, viewer);
      expect(result.status === "ready" && result.isOwner).toBe(expected);
    }
  });

  it("throws when the database read fails", async () => {
    maybeSingle.mockResolvedValueOnce({ data: null, error: { message: "boom" } });
    await expect(readRoastResult(ID, OWNER)).rejects.toThrow("Could not read roast result.");
  });
});
