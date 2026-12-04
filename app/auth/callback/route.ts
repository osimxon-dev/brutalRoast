import { NextResponse } from "next/server";
import { createAuthClient } from "@/lib/supabase/auth-server";
import type { AuthErrorCode } from "@/lib/auth-messages";

// Google va email tasdiqlash havolalari shu yerga qaytadi: code'ni sessiyaga almashtiramiz.
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const fail = (reason: AuthErrorCode) => NextResponse.redirect(`${origin}/login?error=${reason}`);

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
