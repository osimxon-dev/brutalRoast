import "server-only";
import { createPolar } from "@polar-sh/sdk/2026-10";
import type { PolarConfig } from "@/lib/polar-config";

type CheckoutInput = {
  roastId: string;
  userId: string;
  email: string | null;
  /** So'rov manzilidan olingan origin: preview production'ga qaytmasligi uchun. */
  origin: string;
};

/** Roast egasi uchun Polar checkout session yaratadi va to'lov sahifasi manzilini qaytaradi. */
export async function createRoastCheckout(config: PolarConfig, input: CheckoutInput): Promise<string> {
  const polar = createPolar({
    accessToken: config.accessToken,
    environment: config.server,
    timeout: 15,
  });

  const reportUrl = `${input.origin}/roast/${input.roastId}`;
  const checkout = await polar.checkouts.create({
    products: [config.productId],
    // Chegirma kodi bilan narx $0 gacha tushmasin: narx faqat mahsulotning o'zidan.
    allow_discount_codes: false,
    external_customer_id: input.userId,
    ...(input.email ? { customer_email: input.email } : {}),
    metadata: { roast_id: input.roastId, user_id: input.userId },
    success_url: `${reportUrl}?checkout_id={CHECKOUT_ID}`,
    return_url: reportUrl,
  });

  return checkout.url;
}
