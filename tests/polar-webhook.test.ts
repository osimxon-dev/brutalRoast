import { createHmac } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

type Op = { kind: "select" | "update"; table: string; values?: unknown; filters: Array<[string, string, unknown]> };

const db = vi.hoisted(() => ({
  ops: [] as Array<{ kind: "select" | "update"; table: string; values?: unknown; filters: Array<[string, string, unknown]> }>,
  readResult: { data: null, error: null } as { data: unknown; error: unknown },
  writeResult: { error: null } as { error: unknown },
  rpcs: [] as Array<{ name: string; args: Record<string, unknown> }>,
  rpcResult: { data: 1, error: null } as { data: unknown; error: unknown },
}));
const logMetric = vi.hoisted(() => vi.fn());

vi.mock("@/lib/metric", () => ({ logMetric }));
vi.mock("@/lib/supabase/server", () => ({
  createServiceClient: () => ({
    async rpc(name: string, args: Record<string, unknown>) {
      db.rpcs.push({ name, args });
      return db.rpcResult;
    },
    from(table: string) {
      const op: Op = { kind: "select", table, filters: [] };
      db.ops.push(op);
      const chain: Record<string, unknown> = {
        select: () => chain,
        update: (values: unknown) => {
          op.kind = "update";
          op.values = values;
          return chain;
        },
        eq: (column: string, value: unknown) => {
          op.filters.push(["eq", column, value]);
          return chain;
        },
        not: (column: string, operator: string, value: unknown) => {
          op.filters.push(["not", `${column} ${operator}`, value]);
          return chain;
        },
        maybeSingle: async () => db.readResult,
        then: (resolve: (value: unknown) => unknown) => resolve(db.writeResult),
      };
      return chain;
    },
  }),
}));

import { POST } from "@/app/api/webhook/polar/route";

const SECRET = "test-webhook-secret";
const PRODUCT = "product-1";
const ROAST = "11111111-1111-4111-8111-111111111111";
const OWNER = "22222222-2222-4222-8222-222222222222";
const OTHER = "33333333-3333-4333-8333-333333333333";

function order(overrides: Record<string, unknown> = {}) {
  return {
    id: "order-1",
    status: "paid",
    refundable_amount: 500,
    product_id: PRODUCT,
    metadata: { roast_id: ROAST, user_id: OWNER },
    customer: { external_id: OWNER },
    ...overrides,
  };
}

function signedRequest(body: string, { secret = SECRET, timestamp = Math.floor(Date.now() / 1000) } = {}) {
  const id = "msg_1";
  const signature = createHmac("sha256", secret).update(`${id}.${timestamp}.${body}`).digest("base64");
  return new Request("https://brutalroast.example/api/webhook/polar", {
    method: "POST",
    body,
    headers: {
      "webhook-id": id,
      "webhook-timestamp": String(timestamp),
      "webhook-signature": `v1,${signature}`,
    },
  });
}

function event(type: string, data: Record<string, unknown>) {
  return signedRequest(JSON.stringify({ type, timestamp: new Date().toISOString(), data }));
}

const updates = () => db.ops.filter((op) => op.kind === "update");
const orders = () => db.rpcs.filter((call) => call.name === "apply_polar_order");

beforeEach(() => {
  vi.stubEnv("POLAR_ACCESS_TOKEN", "token");
  vi.stubEnv("POLAR_WEBHOOK_SECRET", SECRET);
  vi.stubEnv("POLAR_PRODUCT_ID", PRODUCT);
  vi.stubEnv("POLAR_SERVER", "sandbox");
  vi.stubEnv("VERCEL_ENV", "preview");
  db.ops = [];
  db.readResult = { data: { user_id: OWNER }, error: null };
  db.writeResult = { error: null };
  db.rpcs = [];
  db.rpcResult = { data: 1, error: null };
  logMetric.mockReset();
});

afterEach(() => vi.unstubAllEnvs());

describe("POST /api/webhook/polar", () => {
  it("503 when payments are not configured", async () => {
    vi.stubEnv("POLAR_WEBHOOK_SECRET", "");
    expect((await POST(event("order.paid", order()))).status).toBe(503);
    expect(db.ops).toHaveLength(0);
  });

  it("403 for a bad signature, with no database access", async () => {
    const request = signedRequest(JSON.stringify({ type: "order.paid", data: order() }), { secret: "wrong" });
    expect((await POST(request)).status).toBe(403);
    expect(db.ops).toHaveLength(0);
  });

  it("403 for an old timestamp", async () => {
    const request = signedRequest(JSON.stringify({ type: "order.paid", data: order() }), {
      timestamp: Math.floor(Date.now() / 1000) - 3600,
    });
    expect((await POST(request)).status).toBe(403);
  });

  it("202 for an unknown event type", async () => {
    expect((await POST(event("order.invented", order()))).status).toBe(202);
    expect(db.ops).toHaveLength(0);
  });

  it("400 for a signed body that is not JSON", async () => {
    expect((await POST(signedRequest("not json"))).status).toBe(400);
  });

  it("202 for a signed order.created, with no database access", async () => {
    expect((await POST(event("order.created", order()))).status).toBe(202);
    expect(db.ops).toHaveLength(0);
  });

  it("order.paid records the order as paid and unlocks", async () => {
    const response = await POST(event("order.paid", order()));
    expect(response.status).toBe(200);
    expect(updates()).toHaveLength(0);
    expect(orders()).toEqual([
      { name: "apply_polar_order", args: { p_order_id: "order-1", p_roast_id: ROAST, p_user_id: OWNER, p_status: "paid" } },
    ]);
    expect(logMetric).toHaveBeenCalledWith(
      expect.objectContaining({ service: "polar", op: "order.paid", status: "unlocked", roast_id: ROAST }),
    );
  });

  it("a second active order on the same roast is logged as a duplicate", async () => {
    db.rpcResult = { data: 2, error: null };
    const response = await POST(event("order.paid", order({ id: "order-2" })));
    expect(response.status).toBe(200);
    expect(logMetric).toHaveBeenCalledWith(expect.objectContaining({ op: "order.paid", status: "duplicate" }));
  });

  it("an order without an id changes nothing", async () => {
    const response = await POST(event("order.paid", order({ id: undefined })));
    expect(response.status).toBe(202);
    expect(orders()).toHaveLength(0);
  });

  it.each([
    ["another product", { product_id: "other-product" }],
    ["no metadata", { metadata: {} }],
    ["a roast id that is not a UUID", { metadata: { roast_id: "nope", user_id: OWNER } }],
    ["no user id in the metadata", { metadata: { roast_id: ROAST } }],
    ["a different user id in the metadata", { metadata: { roast_id: ROAST, user_id: OTHER } }],
    ["a different customer external id", { customer: { external_id: OTHER } }],
  ])("order.paid with %s changes nothing", async (_name, overrides) => {
    const response = await POST(event("order.paid", order(overrides)));
    expect(response.status).toBe(202);
    expect(orders()).toHaveLength(0);
  });

  it("order.paid with an absent customer external id still unlocks", async () => {
    const response = await POST(event("order.paid", order({ customer: { external_id: null } })));
    expect(response.status).toBe(200);
    expect(orders()).toHaveLength(1);
  });

  it("order.paid for a roast that does not exist changes nothing", async () => {
    db.readResult = { data: null, error: null };
    expect((await POST(event("order.paid", order()))).status).toBe(202);
    expect(orders()).toHaveLength(0);
  });

  it("a full refund by status records the order as refunded", async () => {
    db.rpcResult = { data: 0, error: null };
    const response = await POST(event("order.refunded", order({ status: "refunded", refundable_amount: 0 })));
    expect(response.status).toBe(200);
    expect(updates()).toHaveLength(0);
    expect(orders()[0]?.args).toEqual({ p_order_id: "order-1", p_roast_id: ROAST, p_user_id: OWNER, p_status: "refunded" });
    expect(logMetric).toHaveBeenCalledWith(expect.objectContaining({ op: "order.refunded", status: "locked" }));
  });

  it("a full refund by refundable_amount 0 records the order as refunded", async () => {
    const response = await POST(event("order.refunded", order({ status: "paid", refundable_amount: 0 })));
    expect(response.status).toBe(200);
    expect(orders()[0]?.args).toMatchObject({ p_status: "refunded" });
  });

  it("a partial refund changes nothing", async () => {
    const response = await POST(
      event("order.refunded", order({ status: "partially_refunded", refundable_amount: 200 })),
    );
    expect(response.status).toBe(202);
    expect(orders()).toHaveLength(0);
  });

  it("a refund for another product changes nothing", async () => {
    const response = await POST(
      event("order.refunded", order({ status: "refunded", refundable_amount: 0, product_id: "other" })),
    );
    expect(response.status).toBe(202);
    expect(orders()).toHaveLength(0);
  });

  it("500 when the roast cannot be read, so Polar retries", async () => {
    db.readResult = { data: null, error: { message: "boom" } };
    expect((await POST(event("order.paid", order()))).status).toBe(500);
    expect(logMetric).toHaveBeenCalledWith(expect.objectContaining({ status: "error" }));
  });

  it("500 when the order cannot be recorded, so Polar retries", async () => {
    db.rpcResult = { data: null, error: { message: "boom" } };
    expect((await POST(event("order.paid", order()))).status).toBe(500);
  });

  it("never logs the email or the secret", async () => {
    await POST(event("order.paid", order({ customer: { external_id: OWNER, email: "buyer@example.com" } })));
    const logged = JSON.stringify(logMetric.mock.calls);
    expect(logged).not.toContain("buyer@example.com");
    expect(logged).not.toContain(SECRET);
  });
});
