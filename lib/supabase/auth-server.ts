import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Sessiya cookie'lari bilan ishlaydigan Supabase client (foydalanuvchi nomidan).
// Service role bu yerda ishlatilmaydi: u faqat roasts jadvali uchun, lib/supabase/server.ts da.
function config() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Supabase auth env o'rnatilmagan");
  return { url, key };
}

export async function createAuthClient() {
  const cookieStore = await cookies();
  const { url, key } = config();
  return createServerClient(url, key, {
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

/** Joriy foydalanuvchi, login qilmagan bo'lsa null. */
export async function getCurrentUser(): Promise<{ id: string; email: string | null } | null> {
  // Auth env sozlanmagan bo'lsa sahifa yiqilmasin: foydalanuvchi "login qilmagan" deb hisoblanadi.
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    console.error("[auth] NEXT_PUBLIC_SUPABASE_URL yoki NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY o'rnatilmagan");
    return null;
  }
  const supabase = await createAuthClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  return { id: data.user.id, email: data.user.email ?? null };
}
