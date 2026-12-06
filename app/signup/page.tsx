import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/auth-form";
import { SiteHeader } from "@/components/site-header";
import { authErrorText } from "@/lib/auth-messages";
import { getCurrentUser } from "@/lib/supabase/auth-server";

export const metadata: Metadata = {
  title: "Sign up — BrutalRoast",
  robots: { index: false },
};

type SearchParams = Promise<{ error?: string }>;

async function SignupContent({ searchParams }: { searchParams: SearchParams }) {
  if (await getCurrentUser()) redirect("/roast");
  const { error } = await searchParams;
  return <AuthForm mode="signup" error={authErrorText(error)} />;
}

// searchParams va cookie Suspense ichida o'qiladi (cacheComponents talabi).
export default function SignupPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <SiteHeader />
      <main
        id="main"
        className="flex flex-1 items-center justify-center px-5 py-16"
      >
        <Suspense fallback={null}>
          <SignupContent searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}
