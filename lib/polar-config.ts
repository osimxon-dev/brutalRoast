import "server-only";

export type PolarConfig = {
  accessToken: string;
  webhookSecret: string;
  productId: string;
  server: "sandbox" | "production";
};

type Env = Record<string, string | undefined>;

function clean(value: string | undefined): string {
  return value?.trim() ?? "";
}

/**
 * Polar sozlamalari. Uch kalitdan biri yo'q yoki bo'sh bo'lsa null (to'lov o'chiq).
 * POLAR_SERVER standarti "sandbox". Production deploy'da (VERCEL_ENV=production)
 * POLAR_SERVER aniq "production" bo'lmasa ham null: sandbox kalitlari adashib haqiqiy saytga tushmasin.
 */
export function polarConfig(env: Env = process.env): PolarConfig | null {
  const accessToken = clean(env.POLAR_ACCESS_TOKEN);
  const webhookSecret = clean(env.POLAR_WEBHOOK_SECRET);
  const productId = clean(env.POLAR_PRODUCT_ID);
  if (!accessToken || !webhookSecret || !productId) return null;

  const server = clean(env.POLAR_SERVER) === "production" ? "production" : "sandbox";
  if (clean(env.VERCEL_ENV) === "production" && server !== "production") return null;

  return { accessToken, webhookSecret, productId, server };
}

export function paymentsEnabled(env: Env = process.env): boolean {
  return polarConfig(env) !== null;
}
