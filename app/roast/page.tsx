import type { Metadata } from "next";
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
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-bg px-4 py-20 text-fg">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_40%_at_50%_45%,rgb(139_92_246/0.16),transparent_70%)]"
        />
        <div className="relative w-full max-w-3xl">
          <h1 className="text-5xl leading-[0.95] font-semibold tracking-[-0.04em] text-balance sm:text-7xl">
            Paste your URL. <span className="text-brand-light">Brace yourself.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-fg2">Public pages only. The free roast takes about 20 seconds.</p>
          <div className="mt-10">
            <RoastForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
