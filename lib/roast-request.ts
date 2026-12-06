/**
 * POST /api/roast body. Model tanlovi ko'rsatilgan bo'lsa (forma server bergan ruxsat etilgan modellar
 * ro'yxatini oldi) tanlangan slug yuboriladi; aks holda `model` yuborilmaydi va server standart Gemini'ni ishlatadi.
 * Alohida modulda: forma komponenti ("use client") ni import qilmasdan test qilish uchun.
 */
export function buildRoastBody(
  url: string,
  models: readonly { slug: string }[] | undefined,
  model: string,
): { url: string; model?: string } {
  return models?.length && model ? { url, model } : { url };
}
