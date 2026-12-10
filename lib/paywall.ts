export type PaywallState = "coming-soon" | "unlock" | "confirming" | "not-owner" | "signed-out" | "unlocked";

type PaywallInput = {
  /** paymentsEnabled(): Polar kalitlari bor. */
  enabled: boolean;
  signedIn: boolean;
  isOwner: boolean;
  /** paid_solution keldi: server uni faqat to'langan roastning egasiga beradi. */
  hasSolution: boolean;
  /** URL'da ?checkout_id= bor (to'lovdan qaytgan). */
  returning: boolean;
};

/**
 * Hisobot sahifasidagi "To'liq tuzatish" qismi qaysi holatda ekanini tanlaydi.
 * Ataylab isPaid kirishi yo'q: egasi bo'lmaganlarga roast to'langani bildirilmaydi.
 */
export function paywallState({ enabled, signedIn, isOwner, hasSolution, returning }: PaywallInput): PaywallState {
  if (hasSolution) return "unlocked";
  if (!enabled) return "coming-soon";
  if (!signedIn) return "signed-out";
  if (!isOwner) return "not-owner";
  return returning ? "confirming" : "unlock";
}
