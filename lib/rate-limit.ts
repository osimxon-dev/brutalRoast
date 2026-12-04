import "server-only";
import { createHash } from "node:crypto";
import { createServiceClient } from "@/lib/supabase/server";

type Window = { name: "h" | "d"; seconds: number; max: number };

// Foydalanuvchi limiti asosiy (login majburiy). IP limiti faqat akkaunt "fermasi"dan himoya:
// NAT/ofis ortidagi ko'p odam bitta IP'ni baham ko'radi, shuning uchun u ancha yuqori.
const LIMITS: Record<"user" | "ip", readonly Window[]> = {
  user: [
    { name: "h", seconds: 3600, max: 5 },
    { name: "d", seconds: 86_400, max: 20 },
  ],
  ip: [
    { name: "h", seconds: 3600, max: 30 },
    { name: "d", seconds: 86_400, max: 100 },
  ],
};

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || req.headers.get("x-real-ip")?.trim() || "unknown";
}

export type RateLimitResult = { ok: true } | { ok: false; retryAfter: number };

/**
 * Kalit: `user:<id>` (soatiga 5, kuniga 20) yoki `ip:<manzil>` (soatiga 30, kuniga 100).
 * Kalit hash qilinadi (IP DB'da ochiq saqlanmaydi). Xato bo'lsa throw qiladi (chaqiruvchi 503 qaytaradi).
 */
export async function checkRateLimit(key: string): Promise<RateLimitResult> {
  const tier = key.startsWith("ip:") ? LIMITS.ip : LIMITS.user;
  const hashed = createHash("sha256").update(key).digest("hex").slice(0, 32);
  const db = createServiceClient();
  for (const limit of tier) {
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
