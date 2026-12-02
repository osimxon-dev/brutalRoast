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
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">
          Paste your URL. Brace yourself.
        </h1>
        <p className="mt-4 max-w-lg text-muted-foreground text-balance">
          Public pages only. The free roast takes about 20 seconds.
        </p>
        <div className="mt-10 flex w-full justify-center">
          <RoastForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
