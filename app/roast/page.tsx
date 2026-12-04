import { Suspense } from "react";
import type { Metadata } from "next";
import { AccountStatus } from "@/components/auth/account-status";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { RoastForm } from "@/components/landing/roast-form";

export const metadata: Metadata = {
  title: "Roast my site — BrutalRoast AI",
  description: "Paste your landing page URL and get a brutally honest AI roast.",
};

export default function RoastPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col items-center justify-center bg-bg px-4 py-20 text-fg">
        <div className="w-full max-w-3xl">
          <h1 className="text-5xl leading-[0.95] font-semibold tracking-[-0.04em] text-balance sm:text-7xl">
            Paste your URL. <span className="text-brand-light">Brace yourself.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-fg2">Public pages only. The roast is free.</p>
          <div className="mt-10">
            <RoastForm />
          </div>
          <Suspense fallback={null}>
            <AccountStatus />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
