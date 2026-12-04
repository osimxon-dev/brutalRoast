import "server-only";
import { cache } from "react";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Sessiya cookie'lari bilan ishlaydigan Supabase client (foydalanuvchi nomidan).
// Service role bu yerda ishlatilmaydi: u faqat roasts jadvali uchun, lib/supabase/server.ts da.

export type CurrentUser = { id: string; email: string | null };

function config(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    console.error("[auth] NEXT_PUBLIC_SUPABASE_URL yoki NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY o'rnatilmagan");
    return null;
  }
  return { url, key };
}

/** Env sozlanmagan bo'lsa null qaytaradi (xato tashlamaydi): sayt ishlayveradi, auth o'chiq bo'ladi. */
export async function createAuthClient() {
  const cfg = config();
  if (!cfg) return null;
  const cookieStore = await cookies();
  return createServerClient(cfg.url, cfg.key, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) cookieStore.set(name, value, options);
        } catch {
          // Server Component ichida cookie yozib bo'lmaydi; proxy sessiyani yangilaydi.
        }
      },
    },
  });
}

/**
 * Joriy foydalanuvchi, login qilmagan (yoki auth sozlanmagan) bo'lsa null.
 * React cache: bir so'rov ichida (metadata + sahifa) Supabase'ga bir marta murojaat qilinadi.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
/** Joriy foydalanuvchi, login qilmagan bo'lsa null. */
export async function getCurrentUser(): Promise<{ id: string; email: string | null } | null> {
  // Auth env sozlanmagan bo'lsa sahifa yiqilmasin: foydalanuvchi "login qilmagan" deb hisoblanadi.
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    console.error("[auth] NEXT_PUBLIC_SUPABASE_URL yoki NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY o'rnatilmagan");
    return null;
  }
  const supabase = await createAuthClient();
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  return { id: data.user.id, email: data.user.email ?? null };
});
