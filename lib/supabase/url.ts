// Supabase loyiha manzili faqat origin bo'lishi kerak: https://<loyiha>.supabase.co
// supabase-js o'zi /auth/v1 va /rest/v1 yo'llarini qo'shadi. Env'da yo'l bo'lsa (masalan /rest/v1),
// so'rovlar /rest/v1/auth/v1/... bo'lib ketadi. Shuning uchun faqat origin olinadi.
export function supabaseOrigin(raw: string | undefined): string | null {
  if (!raw) return null;
  try {
    return new URL(raw.trim()).origin;
  } catch {
    return null;
  }
}
