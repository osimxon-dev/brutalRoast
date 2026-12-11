import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/auth-form";
import { SiteHeader } from "@/components/site-header";
import { authErrorText, authNoticeText } from "@/lib/auth-messages";
import { safeNext } from "@/lib/safe-next";
import { getCurrentUser } from "@/lib/supabase/auth-server";

export const metadata: Metadata = {
  title: "Sign in — BrutalRoast",
  robots: { index: false },
};

type SearchParams = Promise<{ error?: string; message?: string; next?: string | string[] }>;

async function LoginContent({ searchParams }: { searchParams: SearchParams }) {
  const { error, message, next } = await searchParams;
  const destination = safeNext(typeof next === "string" ? next : null);
  if (await getCurrentUser()) redirect(destination ?? "/roast");
  return <AuthForm mode="login" error={authErrorText(error)} message={authNoticeText(message)} next={destination} />;
}

// searchParams va cookie Suspense ichida o'qiladi (cacheComponents talabi), shuning uchun build'da prerender bo'lmaydi.
export default function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <SiteHeader />
      <main
        id="main"
        className="flex flex-1 items-center justify-center px-5 py-16"
      >
        <Suspense fallback={null}>
          <LoginContent searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}
