import { NextResponse } from "next/server";
import { createAuthClient } from "@/lib/supabase/auth-server";
import type { AuthErrorCode } from "@/lib/auth-messages";

// Google va email tasdiqlash havolalari shu yerga qaytadi: code'ni sessiyaga almashtiramiz.
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const fail = (reason: AuthErrorCode) => NextResponse.redirect(`${origin}/login?error=${reason}`);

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
  return NextResponse.redirect(`${origin}/roast`);
}
