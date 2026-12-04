import type { SupabaseClient } from "@supabase/supabase-js";
import type { RoastAIData } from "@/lib/types";

// Bu modul sir saqlamaydi (db klient chaqiruvchidan keladi), shuning uchun
// testlarda server-only'siz import qilinadi.

export const INSERT_ATTEMPTS = 2;
const RETRY_DELAY_MS = 300;
// Postgres: unique_violation. Yozuv avval yozilgan bo'lsa (javob yo'qolgan),
// qayta urinish dublikat qilmasligi uchun id oldindan beriladi va bu xato "muvaffaqiyat" hisoblanadi.
const UNIQUE_VIOLATION = "23505";

export type RoastRow = {
  id: string;
  user_id: string;
  url: string;
  screenshot_url: string | null;
  score: number;
  ai_data: RoastAIData;
  flagged: boolean;
};

export type PersistResult = { ok: true } | { ok: false; message: string };

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * AI natijasini roasts jadvaliga yozadi: INSERT_ATTEMPTS marta urinadi.
 * Hammasi xato bo'lsa natija error_log ga saqlanadi (request_id bilan).
 * error_log ham ishlamasa, natija log'ga to'liq chiqariladi, shunda qo'lda tiklash mumkin.
 */
export async function persistRoast(
  db: SupabaseClient,
  row: RoastRow,
  requestId: string,
  options: { retryDelayMs?: number } = {},
): Promise<PersistResult> {
  const retryDelayMs = options.retryDelayMs ?? RETRY_DELAY_MS;
  let lastMessage = "noma'lum xato";

  for (let attempt = 1; attempt <= INSERT_ATTEMPTS; attempt++) {
    try {
      const { error } = await db.from("roasts").insert(row);
      if (!error) return { ok: true };
      if (error.code === UNIQUE_VIOLATION) return { ok: true };
      lastMessage = error.message;
      console.error(`[roast] insert attempt ${attempt}/${INSERT_ATTEMPTS} failed`, {
        requestId,
        code: error.code,
        message: error.message,
      });
    } catch (e) {
      lastMessage = e instanceof Error ? e.message : String(e);
      console.error(`[roast] insert attempt ${attempt}/${INSERT_ATTEMPTS} threw`, { requestId, message: lastMessage });
    }
    if (attempt < INSERT_ATTEMPTS) await sleep(retryDelayMs);
  }

  await saveToErrorLog(db, row, requestId, lastMessage);
  return { ok: false, message: lastMessage };
}

async function saveToErrorLog(db: SupabaseClient, row: RoastRow, requestId: string, message: string) {
  try {
    const { error } = await db.from("error_log").insert({
      request_id: requestId,
      kind: "roast_insert_failed",
      url: row.url,
      message: message.slice(0, 500),
      payload: row,
    });
    if (!error) {
      console.error(`[roast] result saved to error_log request_id=${requestId}`);
      return;
    }
    console.error(`[roast] error_log insert failed request_id=${requestId}`, error.message);
  } catch (e) {
    console.error(`[roast] error_log insert threw request_id=${requestId}`, e);
  }
  // Oxirgi chora: natija log'da qoladi, request_id bo'yicha qo'lda tiklash mumkin.
  console.error(`[roast] UNSAVED_RESULT request_id=${requestId} payload=${JSON.stringify(row)}`);
}
