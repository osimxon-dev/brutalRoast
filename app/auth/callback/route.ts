import { NextResponse } from "next/server";
import { createAuthClient } from "@/lib/supabase/auth-server";

// Google va email tasdiqlash havolalari shu yerga qaytadi: code'ni sessiyaga almashtiramiz.
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createAuthClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}/roast`);
  }

  const message = encodeURIComponent("Tasdiqlash muddati tugagan yoki xato");
  return NextResponse.redirect(`${origin}/login?error=${message}`);
}
