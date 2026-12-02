import "server-only";
import { z } from "zod";

const webhookSettings = z.object({
  secret: z.string().min(1),
  storeId: z.coerce.number().int().positive(),
  variantId: z.coerce.number().int().positive(),
  testMode: z.enum(["true", "false"]).default("false").transform((mode) => mode === "true"),
});

export function getLemonSqueezySettings() {
  const settings = webhookSettings.safeParse({
    secret: process.env.LEMONSQUEEZY_WEBHOOK_SECRET,
    storeId: process.env.LEMONSQUEEZY_STORE_ID,
    variantId: process.env.LEMONSQUEEZY_VARIANT_ID,
    testMode: process.env.LEMONSQUEEZY_TEST_MODE,
  });
  return settings.success ? settings.data : null;
}

export function getRoastCheckoutUrl(roastId: string) {
  const checkout = process.env.LEMONSQUEEZY_CHECKOUT_URL;
  if (!checkout || !getLemonSqueezySettings()) return null;

  try {
    const url = new URL(checkout);
    if (url.protocol !== "https:" || url.username || url.password) return null;

    url.searchParams.set("checkout[custom][roast_id]", roastId);
    return url.href;
  } catch {
    return null;
  }
}
