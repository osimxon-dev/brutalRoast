// Roast modeli provayderlari uchun umumiy interfeys. Prompt, retry va zod validatsiya
// provayderdan mustaqil: lib/roast-generate.ts da.

export type ProviderName = "gemini" | "experiential";

export type ProviderInput = {
  system: string;
  userText: string;
  /** Skrinshot (base64). Faqat supportsVision === true bo'lsa yuboriladi. */
  image?: { data: string; mimeType: string };
};

/** Modelning xom javobi va (bo'lsa) to'xtash sababi: bo'sh javobni log'da tushuntirish uchun. */
export type ProviderOutput = {
  text: string | undefined;
  finishReason?: string;
  blockReason?: string;
};

/** Log uchun qisqa xato maydonlari: HTTP status va xato kodi, xabar matnisiz. */
export type ProviderErrorFields = { httpStatus?: number; errorCode?: string };

export interface RoastProvider {
  /** Metrikadagi `service` qiymati. */
  readonly name: ProviderName;
  /** Provayder API'siga yuboriladigan model ID. */
  readonly apiId: string;
  readonly supportsVision: boolean;
  /** Kalit yoki sozlama yetishmasa — sabab matni (kalitning o'zisiz), aks holda null. */
  missingConfig(): string | null;
  /** Bitta chaqiriq. API/tarmoq xatosida xato tashlaydi (retry qilinmaydi). */
  generate(input: ProviderInput, signal?: AbortSignal): Promise<ProviderOutput>;
  errorFields(e: unknown): ProviderErrorFields;
}
