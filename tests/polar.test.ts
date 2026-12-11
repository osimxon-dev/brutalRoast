import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const created = vi.hoisted(() => ({
  options: undefined as unknown,
  body: undefined as unknown,
}));

vi.mock("@polar-sh/sdk/2026-10", () => ({
  createPolar: (options: unknown) => {
    created.options = options;
    return {
      checkouts: {
        create: async (body: unknown) => {
          created.body = body;
          return { url: "https://polar.sh/checkout/x" };
        },
      },
    };
  },
}));

import { paymentsEnabled, polarConfig } from "@/lib/polar-config";
import { createRoastCheckout } from "@/lib/polar";

const keys = {
  POLAR_ACCESS_TOKEN: "token",
  POLAR_WEBHOOK_SECRET: "secret",
  POLAR_PRODUCT_ID: "product",
};
const ID = "11111111-1111-4111-8111-111111111111";
const USER = "22222222-2222-4222-8222-222222222222";

beforeEach(() => {
  created.options = undefined;
  created.body = undefined;
});

describe("polarConfig", () => {
  it.each(Object.keys(keys))("is null when %s is missing", (name) => {
    expect(polarConfig({ ...keys, [name]: undefined })).toBeNull();
  });

  it.each(Object.keys(keys))("is null when %s is blank", (name) => {
    expect(polarConfig({ ...keys, [name]: "  \n" })).toBeNull();
  });

  it("defaults the server to sandbox", () => {
    expect(polarConfig(keys)?.server).toBe("sandbox");
    expect(polarConfig({ ...keys, POLAR_SERVER: "staging" })?.server).toBe("sandbox");
    expect(polarConfig({ ...keys, POLAR_SERVER: "production" })?.server).toBe("production");
  });

  it("trims values pasted with whitespace or a newline", () => {
    expect(
      polarConfig({
        POLAR_ACCESS_TOKEN: " token\n",
        POLAR_WEBHOOK_SECRET: "secret ",
        POLAR_PRODUCT_ID: "\nproduct",
        POLAR_SERVER: " production\n",
      }),
    ).toEqual({ accessToken: "token", webhookSecret: "secret", productId: "product", server: "production" });
  });

  it("is off on a production deployment unless the server is production", () => {
    const prod = { ...keys, VERCEL_ENV: "production" };
    expect(polarConfig(prod)).toBeNull();
    expect(polarConfig({ ...prod, POLAR_SERVER: "sandbox" })).toBeNull();
    expect(paymentsEnabled(prod)).toBe(false);
    expect(paymentsEnabled({ ...prod, POLAR_SERVER: "production" })).toBe(true);
  });

  it("works on preview and local with sandbox keys", () => {
    expect(paymentsEnabled({ ...keys, VERCEL_ENV: "preview" })).toBe(true);
    expect(paymentsEnabled(keys)).toBe(true);
    expect(paymentsEnabled({})).toBe(false);
  });
});

describe("createRoastCheckout", () => {
  const config = { accessToken: "token", webhookSecret: "secret", productId: "product", server: "sandbox" as const };

  it("creates a checkout with the exact body and returns its url", async () => {
    const url = await createRoastCheckout(config, {
      roastId: ID,
      userId: USER,
      email: "buyer@example.com",
      origin: "https://preview.example",
    });

    expect(url).toBe("https://polar.sh/checkout/x");
    expect(created.options).toEqual({ accessToken: "token", environment: "sandbox", timeout: 15 });
    expect(created.body).toEqual({
      products: ["product"],
      allow_discount_codes: false,
      external_customer_id: USER,
      customer_email: "buyer@example.com",
      metadata: { roast_id: ID, user_id: USER },
      success_url: `https://preview.example/roast/${ID}?checkout_id={CHECKOUT_ID}`,
      return_url: `https://preview.example/roast/${ID}`,
    });
  });

  it("leaves customer_email out when there is no email", async () => {
    await createRoastCheckout(config, { roastId: ID, userId: USER, email: null, origin: "https://x.example" });
    expect(created.body).not.toHaveProperty("customer_email");
  });
});
