import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DocSections } from "@/components/doc-sections";
import { DocDate } from "@/components/doc-date";
import { LEGAL_UPDATED, PRIVACY } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy — BrutalRoast",
  description: "What BrutalRoast collects, which services process it, what is public and what you can do about it.",
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <article className="mx-auto w-full max-w-[44rem] px-5 py-16 sm:px-6 md:py-24">
          <h1 className="headline text-[clamp(2.75rem,6vw,4.5rem)]">Privacy.</h1>
          <p className="mt-5 text-[1.1875rem] text-fg2">What we collect when you roast a page, and what happens to it. Plain language, and only what the site does today.</p>
          <p className="mt-3 text-sm text-fg2">
            <DocDate iso={LEGAL_UPDATED} prefix="Last updated " />
          </p>
          <div className="mt-14">
            <DocSections sections={PRIVACY} />
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
