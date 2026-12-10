import { Suspense } from "react";
import type { Metadata } from "next";
import { AccountStatus, SignInLink } from "@/components/auth/account-status";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { RoastForm } from "@/components/landing/roast-form";
import { paymentsEnabled } from "@/lib/polar-config";
import { selectableModels } from "@/lib/providers";

const NEXT = [
  "We take a screenshot of your page and read its copy.",
  "The model scores it out of 10 and names three problems.",
  paymentsEnabled()
    ? "The full fix, with rewritten copy, costs $5 once per roast."
    : "The full fix, with rewritten copy, is coming soon.",
];

export const metadata: Metadata = {
  title: "Roast my page — BrutalRoast",
  description: "Paste your landing page URL and get an honest score out of 10.",
};

export default function RoastPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex flex-1 items-center">
        <div className="mx-auto w-full max-w-[80rem] px-5 py-20 text-center sm:px-6 lg:px-10 md:py-28">
          <h1 className="headline text-[clamp(2.75rem,7vw,5rem)] tracking-[-0.045em]">Paste your URL.</h1>
          <p className="mx-auto mt-5 max-w-xl text-[clamp(1.1875rem,2.2vw,1.5rem)] leading-snug tracking-[-0.02em] text-fg2">
            Public pages only. The roast is free.
          </p>
          <div className="mx-auto mt-10 max-w-xl">
            <RoastForm models={selectableModels()} />
          </div>
          <div className="mx-auto mt-6 max-w-xl">
            <Suspense fallback={<SignInLink />}>
              <AccountStatus />
            </Suspense>
          </div>
          <ol className="mx-auto mt-20 grid max-w-3xl gap-8 text-left sm:grid-cols-3">
            {NEXT.map((t, i) => (
              <li key={t}>
                <p className="headline text-4xl text-fg2">{i + 1}</p>
                <p className="mt-3 text-fg2">{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
