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
      <main className="flex flex-1 flex-col items-center justify-center bg-ink px-4 py-20 text-paper">
        <div className="w-full max-w-3xl">
          <h1 className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight text-balance sm:text-7xl">
            Paste your URL. <span className="text-brand">Brace yourself.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-paper/70">Public pages only. The free roast takes about 20 seconds.</p>
          <div className="mt-10">
            <RoastForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
