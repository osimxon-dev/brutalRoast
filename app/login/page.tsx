import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/auth-form";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { authErrorText, authNoticeText } from "@/lib/auth-messages";
import { getCurrentUser } from "@/lib/supabase/auth-server";

export const metadata: Metadata = {
  title: "Sign in | BrutalRoast AI",
  robots: { index: false },
};

type SearchParams = Promise<{ error?: string; message?: string }>;

async function LoginContent({ searchParams }: { searchParams: SearchParams }) {
  if (await getCurrentUser()) redirect("/roast");
  const { error, message } = await searchParams;
  return <AuthForm mode="login" error={authErrorText(error)} message={authNoticeText(message)} />;
}

// searchParams va cookie Suspense ichida o'qiladi (cacheComponents talabi).
export default function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col bg-bg text-fg">
        <Suspense fallback={null}>
          <LoginContent searchParams={searchParams} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
