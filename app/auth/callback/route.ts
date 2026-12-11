import { NextResponse, type NextRequest } from "next/server";
import { createAuthClient } from "@/lib/supabase/auth-server";
import type { AuthErrorCode } from "@/lib/auth-messages";
import { AUTH_CALLBACK_PATH, AUTH_NEXT_COOKIE, safeNext } from "@/lib/safe-next";

// Google va email tasdiqlash havolalari shu yerga qaytadi: code'ni sessiyaga almashtiramiz.
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const remembered = request.cookies.get(AUTH_NEXT_COOKIE);
  const next = safeNext(searchParams.get("next") ?? remembered?.value);

  function redirectTo(url: URL) {
    const response = NextResponse.redirect(url);
    if (remembered) response.cookies.set(AUTH_NEXT_COOKIE, "", { path: AUTH_CALLBACK_PATH, maxAge: 0 });
    return response;
  }

  function fail(reason: AuthErrorCode) {
    const url = new URL("/login", origin);
    url.searchParams.set("error", reason);
    if (next) url.searchParams.set("next", next);
    return redirectTo(url);
  }

  // Supabase xatoni query orqali yuboradi, masalan havola ikkinchi marta bosilganda
  // error_code=flow_state_already_used. Sababi Vercel log'ida ko'rinsin.
  const supabaseError = searchParams.get("error_code") ?? searchParams.get("error");
  if (supabaseError) {
    console.error("[auth] callback error", supabaseError);
    return fail("link_invalid");
  }
  if (!code) return fail("link_invalid");

  const supabase = await createAuthClient();
  if (!supabase) return fail("unavailable");

  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    console.error("[auth] code exchange failed", error.code ?? error.message);
    return fail("link_invalid");
  }
  return redirectTo(new URL(next ?? "/roast", origin));
}
