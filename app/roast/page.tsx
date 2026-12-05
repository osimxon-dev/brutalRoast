import { Suspense } from "react";
import type { Metadata } from "next";
import { AccountStatus } from "@/components/auth/account-status";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { RoastForm } from "@/components/landing/roast-form";
import { InkTrail } from "@/components/landing/ink-trail";
import { selectableModels } from "@/lib/providers";

const NEXT = [
  "We take a real screenshot of your page and read its copy.",
  "The AI scores it out of 10 and names three problems.",
  "Want the fix? The blueprint rewrites your hero for $5.",
];

export const metadata: Metadata = {
  title: "Roast my site — BrutalRoast AI",
  description: "Paste your landing page URL and get a brutally honest AI roast.",
};

export default function RoastPage() {
  return (
    <>
      <SiteHeader />
      <main
        id="main"
        className="paper-ruled relative flex flex-1 items-center overflow-hidden bg-bg text-fg [--margin-x:1.25rem] sm:[--margin-x:2.25rem]"
      >
        <InkTrail />
        <div className="relative mx-auto w-full max-w-[90rem] px-5 py-20 sm:px-8 sm:pl-14">
          <p className="kicker enter-rise flex items-center gap-2">
            <span aria-hidden className="size-2 bg-brand" />
            Public pages only · the roast is free
          </p>
          <h1 className="display mt-5 text-[clamp(2.75rem,7.4vw,7.5rem)]">
            <span className="enter-rise block [--d:80ms]">Paste your URL.</span>
            <span className="enter-rise block text-brand [--d:180ms]">Brace yourself.</span>
          </h1>
          <div className="enter-rise mt-12 max-w-3xl [--d:300ms]">
            <RoastForm models={selectableModels()} />
          </div>
          <Suspense fallback={null}>
            <AccountStatus />
          </Suspense>
          <ol className="mt-14 grid max-w-4xl gap-6 border-t-2 border-ink pt-8 sm:grid-cols-3">
            {NEXT.map((t, i) => (
              <li key={t} className="flex gap-3">
                <span className="hand text-3xl leading-none">{i + 1}.</span>
                <span className="text-fg2">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
