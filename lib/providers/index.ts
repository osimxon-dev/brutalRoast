import "server-only";
import { MODELS } from "@/lib/models";
import { createGeminiProvider } from "@/lib/providers/gemini";
import type { RoastProvider } from "@/lib/providers/types";

type Entry = {
  /** Roast formasidagi tanlovda ko'rinadigan nom: haqiqatan chaqiriladigan model. */
  label: string;
  create: () => RoastProvider;
};

// Ruxsat ro'yxati: slug faqat (1) shu REGISTRY'da bo'lsa va (2) lib/models.ts da status === "live" bo'lsa ishlaydi.
// Ro'yxatda yo'q har qanday slug (shu jumladan senzurasiz variantlar) shu tuzilish bilan rad etiladi.
// Gateway (lib/providers/experiential.ts) modellari sinovdan (Ilova 5, B5–B6) o'tmaguncha bu yerga qo'shilmaydi.
const REGISTRY: Record<string, Entry> = {
  // Diqqat: lib/models.ts dagi bu yozuvning nomi ("Gemini 2.5 Flash") eskirgan. Aslida
  // lib/providers/gemini.ts dagi GEMINI_MODEL chaqiriladi; formada shu haqiqiy nom ko'rsatiladi.
  "gemini-2-5-flash": { label: "Gemini 3.5 Flash-Lite", create: () => createGeminiProvider() },
};

function isLive(slug: string): boolean {
  return MODELS.some((m) => m.slug === slug && m.status === "live");
}

/** Senzurasiz variantlar hech qachon ishlatilmaydi (Ilova 4, 3-bo'lim): matnlardan birida shu so'z bo'lsa — true. */
export function isUncensoredModel(...texts: (string | undefined)[]): boolean {
  return texts.some((t) => t !== undefined && /uncensored/i.test(t));
}

/** Ruxsat: registry'da bor, lib/models.ts da live va slug, nom yoki label senzurasiz variant emas. */
function isAllowed(slug: string): boolean {
  if (!Object.hasOwn(REGISTRY, slug) || !isLive(slug)) return false;
  const name = MODELS.find((m) => m.slug === slug)?.name;
  return !isUncensoredModel(slug, name, REGISTRY[slug].label);
}

/** Roast uchun tanlash mumkin bo'lgan slug'lar (registry ∩ live). Birinchisi — standart. */
export function selectableModelSlugs(): string[] {
  return Object.keys(REGISTRY).filter(isAllowed);
}

export type SelectableModel = { slug: string; label: string };

/** Roast formasidagi tanlov uchun: faqat ruxsat etilgan modellar. */
export function selectableModels(): SelectableModel[] {
  return selectableModelSlugs().map((slug) => ({ slug, label: REGISTRY[slug].label }));
}

/**
 * Model yuborilmasa — standart Gemini (lib/models.ts o'qilmaydi).
 * Yuborilgan slug ruxsat ro'yxatida bo'lmasa — null (route 400 qaytaradi).
 */
export function resolveProvider(slug?: string): RoastProvider | null {
  if (slug === undefined) return createGeminiProvider();
  if (!isAllowed(slug)) return null;
  return REGISTRY[slug].create();
}
