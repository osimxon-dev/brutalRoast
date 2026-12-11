import { beforeEach, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/roast/[id]/route";

const mocks = vi.hoisted(() => ({
  getCurrentUser: vi.fn(),
  readRoastResult: vi.fn(),
}));

vi.mock("@/lib/supabase/auth-server", () => ({ getCurrentUser: mocks.getCurrentUser }));
vi.mock("@/lib/roast-results", () => ({ readRoastResult: mocks.readRoastResult }));

const id = "11111111-1111-4111-8111-111111111111";
const solution = {
  rewritten_hero: { headline: "Paid headline", subheadline: "Paid subheadline", cta_button: "Paid CTA" },
  value_props: ["One", "Two", "Three"],
  actionable_fixes: [],
};
const report = {
  id,
  url: "https://example.com",
  screenshot_url: null,
  score: 7,
  score_label: "Promising",
  savage_summary: "Make the offer clearer",
  free_points: [],
  is_paid: true,
  paid_solution: null,
};

function request() {
  return GET(new Request(`http://localhost/api/roast/${id}`), { params: Promise.resolve({ id }) });
}

beforeEach(() => vi.resetAllMocks());

describe("GET /api/roast/[id]", () => {
  it.each([null, { id: "another-user" }])("omits payment status for non-owners (%j)", async (viewer) => {
    mocks.getCurrentUser.mockResolvedValue(viewer);
    mocks.readRoastResult.mockResolvedValue({ status: "ready", isOwner: false, roast: report });

    const response = await request();

    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    const body = await response.json();
    expect(body).not.toHaveProperty("is_paid");
    expect(body).toMatchObject({ id, score: 7, paid_solution: null });
    expect(mocks.readRoastResult).toHaveBeenCalledWith(id, viewer?.id ?? null);
  });

  it.each([true, false])("keeps the owner's status and solution contract (is_paid=%s)", async (isPaid) => {
    const paidSolution = isPaid ? solution : null;
    mocks.getCurrentUser.mockResolvedValue({ id: "owner" });
    mocks.readRoastResult.mockResolvedValue({
      status: "ready",
      isOwner: true,
      roast: { ...report, is_paid: isPaid, paid_solution: paidSolution },
    });

    const response = await request();
    expect(await response.json()).toMatchObject({ is_paid: isPaid, paid_solution: paidSolution });
  });
});
