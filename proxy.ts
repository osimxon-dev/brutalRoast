import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseOrigin } from "@/lib/supabase/url";

// Har so'rovda Supabase sessiyasini yangilaydi (cookie'lar muddati tugamasligi uchun).
// Next.js 16: fayl nomi proxy.ts (eski middleware.ts o'rniga). Hujjat: node_modules/next/dist/docs/.../proxy.md
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const url = supabaseOrigin(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  // Kalit sozlanmagan bo'lsa, butun sayt to'xtamasin: sessiya yangilanmaydi, auth ishlamaydi.
  if (!url || !key) return response;

  const supabase = createServerClient(
    url,
    key,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet) {
          for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
          response = NextResponse.next({ request });
          for (const { name, value, options } of cookiesToSet) response.cookies.set(name, value, options);
        },
      },
    },
  );

  await supabase.auth.getUser();
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
