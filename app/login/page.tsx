import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Sign in | BrutalRoast AI",
  robots: { index: false },
};

async function LoginContent({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const { error, message } = await searchParams;
  return <AuthForm mode="login" error={error} message={message} />;
}

// searchParams Suspense ichida o'qiladi (cacheComponents talabi), shuning uchun build'da prerender bo'lmaydi.
export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}
