import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const mocks = vi.hoisted(() => ({
  getCurrentUser: vi.fn(),
  readRoastResult: vi.fn(),
  createRoastCheckout: vi.fn(),
  logMetric: vi.fn(),
}));

vi.mock("@/lib/supabase/auth-server", () => ({ getCurrentUser: mocks.getCurrentUser }));
vi.mock("@/lib/roast-results", () => ({ readRoastResult: mocks.readRoastResult }));
vi.mock("@/lib/polar", () => ({ createRoastCheckout: mocks.createRoastCheckout }));
vi.mock("@/lib/metric", () => ({ logMetric: mocks.logMetric }));

import { POST } from "@/app/api/roast/[id]/checkout/route";

const ID = "11111111-1111-4111-8111-111111111111";
const USER = { id: "22222222-2222-4222-8222-222222222222", email: "buyer@example.com" };

function call(id = ID, url = `https://brutalroast.example/api/roast/${id}/checkout`) {
  return POST(new Request(url, { method: "POST" }), { params: Promise.resolve({ id }) } as never);
}

function ready(overrides: { isOwner?: boolean; is_paid?: boolean } = {}) {
  return { status: "ready", roast: { id: ID, is_paid: overrides.is_paid ?? false }, isOwner: overrides.isOwner ?? true };
}

beforeEach(() => {
  vi.stubEnv("POLAR_ACCESS_TOKEN", "token");
  vi.stubEnv("POLAR_WEBHOOK_SECRET", "secret");
  vi.stubEnv("POLAR_PRODUCT_ID", "product");
  vi.stubEnv("POLAR_SERVER", "sandbox");
  vi.stubEnv("VERCEL_ENV", "preview");
  Object.values(mocks).forEach((m) => m.mockReset());
  mocks.getCurrentUser.mockResolvedValue(USER);
  mocks.readRoastResult.mockResolvedValue(ready());
  mocks.createRoastCheckout.mockResolvedValue("https://polar.sh/checkout/x");
});

afterEach(() => vi.unstubAllEnvs());

describe("POST /api/roast/[id]/checkout", () => {
  it("503 when payments are not configured", async () => {
    vi.stubEnv("POLAR_ACCESS_TOKEN", "");
    expect((await call()).status).toBe(503);
  });

  it("503 on a production deployment that still holds sandbox keys", async () => {
    vi.stubEnv("VERCEL_ENV", "production");
    expect((await call()).status).toBe(503);
  });

  it("401 without a signed-in user", async () => {
    mocks.getCurrentUser.mockResolvedValue(null);
    expect((await call()).status).toBe(401);
  });

  it("400 when the id is not a UUID", async () => {
    expect((await call("nope")).status).toBe(400);
  });

  it.each(["missing", "incomplete"])("404 when the roast is %s", async (status) => {
    mocks.readRoastResult.mockResolvedValue({ status });
    expect((await call()).status).toBe(404);
  });

  it("403 when the viewer is not the owner", async () => {
    mocks.readRoastResult.mockResolvedValue(ready({ isOwner: false }));
    expect((await call()).status).toBe(403);
  });

  it("409 when the roast is already paid", async () => {
    mocks.readRoastResult.mockResolvedValue(ready({ is_paid: true }));
    expect((await call()).status).toBe(409);
  });

  it("503 when the roast cannot be read", async () => {
    mocks.readRoastResult.mockRejectedValue(new Error("db"));
    expect((await call()).status).toBe(503);
  });

  it("502 when Polar fails", async () => {
    mocks.createRoastCheckout.mockRejectedValue(new Error("polar"));
    const response = await call();
    expect(response.status).toBe(502);
    expect(mocks.logMetric).toHaveBeenCalledWith(expect.objectContaining({ service: "polar", op: "checkout", status: "error" }));
  });

  it("never calls Polar unless every check passed", async () => {
    mocks.getCurrentUser.mockResolvedValue(null);
    await call();
    mocks.getCurrentUser.mockResolvedValue(USER);
    await call("nope");
    mocks.readRoastResult.mockResolvedValue({ status: "missing" });
    await call();
    mocks.readRoastResult.mockResolvedValue(ready({ isOwner: false }));
    await call();
    mocks.readRoastResult.mockResolvedValue(ready({ is_paid: true }));
    await call();
    expect(mocks.createRoastCheckout).not.toHaveBeenCalled();
  });

  it("200 with the checkout url, using the request origin", async () => {
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "https://brutalroast.vercel.app");
    const response = await call(ID, `https://preview.example/api/roast/${ID}/checkout`);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ url: "https://polar.sh/checkout/x" });
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    expect(mocks.createRoastCheckout).toHaveBeenCalledWith(
      expect.objectContaining({ productId: "product", server: "sandbox" }),
      { roastId: ID, userId: USER.id, email: USER.email, origin: "https://preview.example" },
    );
    expect(mocks.logMetric).toHaveBeenCalledWith(
      expect.objectContaining({ service: "polar", op: "checkout", status: "ok", roast_id: ID }),
    );
    expect(JSON.stringify(mocks.logMetric.mock.calls)).not.toContain("buyer@example.com");
  });

  it("in production, returns to the configured site and ignores the request host", async () => {
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("POLAR_SERVER", "production");
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "https://brutalroast.vercel.app/");
    const response = await call(ID, `https://other-host.example/api/roast/${ID}/checkout`);

    expect(response.status).toBe(200);
    expect(mocks.createRoastCheckout).toHaveBeenCalledWith(
      expect.objectContaining({ server: "production" }),
      expect.objectContaining({ origin: "https://brutalroast.vercel.app" }),
    );
  });

  it("in production, accepts NEXT_PUBLIC_APP_URL without a protocol", async () => {
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("POLAR_SERVER", "production");
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "brutalroast.vercel.app");
    const response = await call(ID, `https://other-host.example/api/roast/${ID}/checkout`);

    expect(response.status).toBe(200);
    expect(mocks.createRoastCheckout).toHaveBeenCalledWith(
      expect.objectContaining({ server: "production" }),
      expect.objectContaining({ origin: "https://brutalroast.vercel.app" }),
    );
  });

  it("carries Cache-Control: private, no-store on errors too", async () => {
    mocks.getCurrentUser.mockResolvedValue(null);
    expect((await call()).headers.get("Cache-Control")).toBe("private, no-store");
  });
});
