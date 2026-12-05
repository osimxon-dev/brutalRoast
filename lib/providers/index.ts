import "server-only";
import { MODELS } from "@/lib/models";
import { createGeminiProvider } from "@/lib/providers/gemini";
import type { RoastProvider } from "@/lib/providers/types";

// Ruxsat ro'yxati: slug faqat (1) shu REGISTRY'da bo'lsa va (2) lib/models.ts da status === "live" bo'lsa ishlaydi.
// Ro'yxatda yo'q har qanday slug (shu jumladan senzurasiz variantlar) shu tuzilish bilan rad etiladi.
// Gateway (lib/providers/experiential.ts) modellari sinovdan (Ilova 5, B5–B6) o'tmaguncha bu yerga qo'shilmaydi.
const REGISTRY: Record<string, () => RoastProvider> = {
  // Diqqat: lib/models.ts dagi bu yozuvning nomi ("Gemini 2.5 Flash") eskirgan. Aslida
  // lib/providers/gemini.ts dagi GEMINI_MODEL chaqiriladi; nomni yangilash alohida qaror.
  "gemini-2-5-flash": () => createGeminiProvider(),
};

function isLive(slug: string): boolean {
  return MODELS.some((m) => m.slug === slug && m.status === "live");
}

/** Roast uchun tanlash mumkin bo'lgan slug'lar (registry ∩ live). */
export function selectableModelSlugs(): string[] {
  return Object.keys(REGISTRY).filter(isLive);
}

/**
 * Model yuborilmasa — standart Gemini (lib/models.ts o'qilmaydi).
 * Yuborilgan slug ruxsat ro'yxatida bo'lmasa — null (route 400 qaytaradi).
 */
export function resolveProvider(slug?: string): RoastProvider | null {
  if (slug === undefined) return createGeminiProvider();
  if (!Object.hasOwn(REGISTRY, slug) || !isLive(slug)) return null;
  return REGISTRY[slug]();
}
