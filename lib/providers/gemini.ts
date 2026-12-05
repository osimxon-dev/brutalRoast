import "server-only";
import { ApiError, GoogleGenAI, HarmBlockThreshold, HarmCategory } from "@google/genai";
import type { ProviderErrorFields, ProviderInput, ProviderOutput, RoastProvider } from "@/lib/providers/types";

// gemini-2.5-flash yangi foydalanuvchilarga yopilgan: generateContent 404 NOT_FOUND qaytaradi
// (GET /models/gemini-2.5-flash esa hali 200 beradi). Google xato javobida shu modelni tavsiya qiladi.
export const GEMINI_MODEL = "gemini-3.5-flash-lite";

const SAFETY_SETTINGS = [
  HarmCategory.HARM_CATEGORY_HARASSMENT,
  HarmCategory.HARM_CATEGORY_HATE_SPEECH,
  HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
  HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
].map((category) => ({ category, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE }));

/** API xatosidan log uchun qisqa maydonlar: HTTP status va xato kodi (masalan NOT_FOUND), xabar matnisiz. */
function errorFields(e: unknown): ProviderErrorFields {
  if (e instanceof ApiError) {
    let errorCode: string | undefined;
    try {
      errorCode = (JSON.parse(e.message) as { error?: { status?: string } }).error?.status;
    } catch {
      // Xabar JSON emas: faqat HTTP status yoziladi.
    }
    return { httpStatus: e.status, errorCode };
  }
  return { errorCode: e instanceof Error ? e.name : "unknown" };
}

export function createGeminiProvider(apiId: string = GEMINI_MODEL): RoastProvider {
  return {
    name: "gemini",
    apiId,
    supportsVision: true,
    missingConfig: () => (process.env.GEMINI_API_KEY ? null : "GEMINI_API_KEY o'rnatilmagan"),
    errorFields,
    async generate(input: ProviderInput, signal?: AbortSignal): Promise<ProviderOutput> {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: apiId,
        contents: [
          {
            role: "user",
            parts: [{ text: input.userText }, ...(input.image ? [{ inlineData: input.image }] : [])],
          },
        ],
        config: {
          systemInstruction: input.system,
          responseMimeType: "application/json",
          temperature: 0.7,
          safetySettings: SAFETY_SETTINGS,
          ...(signal ? { abortSignal: signal } : {}),
        },
      });
      return {
        text: response.text,
        finishReason: response.candidates?.[0]?.finishReason,
        blockReason: response.promptFeedback?.blockReason,
      };
    },
  };
}
