// Tashqi chaqiriqlar (Gemini, Microlink) uchun bir qatorli log: `[metric] {...}`.
// Vercel log'larida qidirish va kunlik chaqiriqlar/xato foizini hisoblash uchun.

export type MetricFields = {
  service: "gemini" | "experiential" | "microlink" | "polar";
  op: string;
  status: string | number;
  durationMs: number;
  request_id?: string;
  roast_id?: string;
  [key: string]: string | number | boolean | undefined;
};

/** Bitta roast so'rovi bo'ylab uzatiladigan identifikatorlar (log'larni bog'lash uchun). */
export type CallContext = { requestId?: string; roastId?: string };

export function metricIds(ctx: CallContext): Pick<MetricFields, "request_id" | "roast_id"> {
  return { request_id: ctx.requestId, roast_id: ctx.roastId };
}

export function logMetric(fields: MetricFields): void {
  console.log(`[metric] ${JSON.stringify({ ts: new Date().toISOString(), ...fields })}`);
}
