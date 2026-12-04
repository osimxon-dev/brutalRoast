// Tashqi chaqiriqlar (Gemini, Microlink) uchun bir qatorli log: `[metric] {...}`.
// Vercel log'larida qidirish va kunlik chaqiriqlar/xato foizini hisoblash uchun.

export type MetricFields = {
  service: "gemini" | "microlink";
  op: string;
  status: string | number;
  durationMs: number;
  request_id?: string;
  roast_id?: string;
  [key: string]: string | number | boolean | undefined;
};

export function logMetric(fields: MetricFields): void {
  console.log(`[metric] ${JSON.stringify({ ts: new Date().toISOString(), ...fields })}`);
}
