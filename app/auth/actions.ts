"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createAuthClient, getPublishableKey } from "@/lib/supabase/auth-server";
import { fromSupabaseError, type AuthErrorCode, type AuthNoticeCode } from "@/lib/auth-messages";

const signUpInput = z.object({
  email: z.email(),
  password: z.string().min(8),
});

// Login'da parol uzunligini tekshirmaymiz: noto'g'ri parol baribir Supabase'da rad etiladi.
const signInInput = z.object({
  email: z.email(),
  password: z.string().min(1),
});

type AuthPath = "/login" | "/signup";

function fail(path: AuthPath, code: AuthErrorCode): never {
  redirect(`${path}?error=${code}`);
}

function notice(path: AuthPath, code: AuthNoticeCode): never {
  redirect(`${path}?message=${code}`);
}

/**
 * Callback manzili uchun saytning haqiqiy origin'i (so'rovdan).
 * NEXT_PUBLIC_APP_URL faqat zaxira: lokal ishlaganda production domenga qaytib ketmaslik uchun.
 * Server Action'larda Next.js Origin va Host mosligini o'zi tekshiradi (CSRF himoyasi).
 */
async function siteOrigin(): Promise<string> {
  const h = await headers();
  const origin = h.get("origin");
  if (origin) return origin;
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (host) return `${h.get("x-forwarded-proto") ?? "http"}://${host}`;
  return (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");
}

function readCredentials(formData: FormData) {
  return { email: formData.get("email"), password: formData.get("password") };
}

export async function signUp(formData: FormData) {
  const parsed = signUpInput.safeParse(readCredentials(formData));
  if (!parsed.success) fail("/signup", "invalid_input");

  const supabase = await createAuthClient();
  if (!supabase) fail("/signup", "unavailable");

  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: { emailRedirectTo: `${await siteOrigin()}/auth/callback` },
  });
  if (error) {
    // Haqiqiy sabab Vercel Runtime Logs da ko'rinishi uchun (foydalanuvchiga umumiy xabar boriladi).
    console.error("[auth] signUp failed", error.code ?? "no-code", error.status ?? "no-status", error.message);
    fail("/signup", fromSupabaseError(error.code, "signup_failed"));
  }

  // Supabase'da "Confirm email" o'chiq bo'lsa, sessiya darhol beriladi.
  if (data.session) redirect("/roast");
  notice("/login", "check_email");
}

export async function signIn(formData: FormData) {
  const parsed = signInInput.safeParse(readCredentials(formData));
  if (!parsed.success) fail("/login", "invalid_input");

  const supabase = await createAuthClient();
  if (!supabase) fail("/login", "unavailable");

  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  // Faqat aniq "noto'g'ri parol" kodi "wrong password" deb ko'rsatiladi; tarmoq/server xatosi esa "unavailable".
  if (error) fail("/login", fromSupabaseError(error.code, "unavailable"));
  redirect("/roast");
}

export async function signInWithGoogle() {
  const supabase = await createAuthClient();
  if (!supabase) fail("/login", "unavailable");

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${await siteOrigin()}/auth/callback` },
  });
  if (error || !data.url) fail("/login", "google_failed");

  // Supabase /auth/v1/authorize brauzerdan ochiladi va apikey so'raydi (URL parametri sifatida).
  const target = new URL(data.url);
  const key = getPublishableKey();
  if (key) target.searchParams.set("apikey", key);
  redirect(target.toString());
}

export async function signOut() {
  const supabase = await createAuthClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/");
}
