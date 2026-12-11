"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createAuthClient, getPublishableKey } from "@/lib/supabase/auth-server";
import { fromSupabaseError, type AuthErrorCode, type AuthNoticeCode } from "@/lib/auth-messages";
import { AUTH_CALLBACK_PATH, AUTH_NEXT_COOKIE, safeNext } from "@/lib/safe-next";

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

function redirectAuth(
  path: AuthPath,
  feedback: { error: AuthErrorCode } | { message: AuthNoticeCode },
  next: string | null,
): never {
  const params = new URLSearchParams(feedback);
  if (next) params.set("next", next);
  redirect(`${path}?${params}`);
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

function readNext(formData: FormData) {
  const next = formData.get("next");
  return safeNext(typeof next === "string" ? next : null);
}

// Keep the Supabase redirect URL fixed so it matches the exact callback allowlist entry.
async function rememberCallbackNext(next: string | null, callbackUrl: URL) {
  (await cookies()).set(AUTH_NEXT_COOKIE, next ?? "", {
    path: AUTH_CALLBACK_PATH,
    httpOnly: true,
    sameSite: "lax",
    secure: callbackUrl.protocol === "https:",
    maxAge: next ? 24 * 60 * 60 : 0,
  });
}

export async function signUp(formData: FormData) {
  const next = readNext(formData);
  const parsed = signUpInput.safeParse(readCredentials(formData));
  if (!parsed.success) redirectAuth("/signup", { error: "invalid_input" }, next);

  const supabase = await createAuthClient();
  if (!supabase) redirectAuth("/signup", { error: "unavailable" }, next);
  const callbackUrl = new URL(AUTH_CALLBACK_PATH, await siteOrigin());

  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: { emailRedirectTo: callbackUrl.href },
  });
  if (error) {
    // Haqiqiy sabab Vercel Runtime Logs da ko'rinishi uchun (foydalanuvchiga umumiy xabar boriladi).
    console.error("[auth] signUp failed", error.code ?? "no-code", error.status ?? "no-status", error.message);
    redirectAuth("/signup", { error: fromSupabaseError(error.code, "signup_failed") }, next);
  }

  // Supabase'da "Confirm email" o'chiq bo'lsa, sessiya darhol beriladi.
  if (data.session) redirect(next ?? "/roast");
  await rememberCallbackNext(next, callbackUrl);
  redirectAuth("/login", { message: "check_email" }, next);
}

export async function signIn(formData: FormData) {
  const next = readNext(formData);
  const parsed = signInInput.safeParse(readCredentials(formData));
  if (!parsed.success) redirectAuth("/login", { error: "invalid_input" }, next);

  const supabase = await createAuthClient();
  if (!supabase) redirectAuth("/login", { error: "unavailable" }, next);

  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  // Faqat aniq "noto'g'ri parol" kodi "wrong password" deb ko'rsatiladi; tarmoq/server xatosi esa "unavailable".
  if (error) redirectAuth("/login", { error: fromSupabaseError(error.code, "unavailable") }, next);
  redirect(next ?? "/roast");
}

export async function signInWithGoogle(formData: FormData) {
  const next = readNext(formData);
  const supabase = await createAuthClient();
  if (!supabase) redirectAuth("/login", { error: "unavailable" }, next);
  const callbackUrl = new URL(AUTH_CALLBACK_PATH, await siteOrigin());

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: callbackUrl.href },
  });
  if (error || !data.url) redirectAuth("/login", { error: "google_failed" }, next);
  await rememberCallbackNext(next, callbackUrl);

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
