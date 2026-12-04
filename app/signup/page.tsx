import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";

import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Sign up | BrutalRoast AI",
  robots: { index: false },
};

async function SignupContent({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return <AuthForm mode="signup" error={error} />;
}

// searchParams Suspense ichida o'qiladi (cacheComponents talabi).
export default function SignupPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  return (
    <Suspense fallback={null}>
      <SignupContent searchParams={searchParams} />
    </Suspense>
  );
}
