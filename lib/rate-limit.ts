import "server-only";
import { createHash } from "node:crypto";
import { createServiceClient } from "@/lib/supabase/server";

const LIMITS = [
  { name: "h", seconds: 3600, max: 5 },
  { name: "d", seconds: 86_400, max: 20 },
] as const;

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || req.headers.get("x-real-ip")?.trim() || "unknown";
}

export type RateLimitResult = { ok: true } | { ok: false; retryAfter: number };

/**
 * Har bir kalit uchun soatiga 5, kuniga 20 so'rov. Kalit: `user:<id>` yoki `ip:<manzil>`.
 * Kalit hash qilinadi (IP DB'da ochiq saqlanmaydi). Xato bo'lsa throw qiladi (chaqiruvchi 503 qaytaradi).
 */
export async function checkRateLimit(key: string): Promise<RateLimitResult> {
  const hashed = createHash("sha256").update(key).digest("hex").slice(0, 32);
  const db = createServiceClient();
  for (const limit of LIMITS) {
    const { data, error } = await db.rpc("rate_limit_hit", {
      p_key: `${hashed}:${limit.name}`,
      p_window_seconds: limit.seconds,
    });
    if (error) throw new Error("Rate limit storage xatosi", { cause: error });
    if (typeof data === "number" && data > limit.max) {
      const elapsed = Math.floor(Date.now() / 1000) % limit.seconds;
      return { ok: false, retryAfter: limit.seconds - elapsed };
    }
  }
  return { ok: true };
}
