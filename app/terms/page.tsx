import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DocSections } from "@/components/doc-sections";
import { DocDate } from "@/components/doc-date";
import { LEGAL_UPDATED, TERMS } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms — BrutalRoast",
  description: "The terms for using BrutalRoast: accounts, fair use, reports and shared links.",
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <article className="mx-auto w-full max-w-[44rem] px-5 py-16 sm:px-6 md:py-24">
          <h1 className="headline text-[clamp(2.75rem,6vw,4.5rem)]">Terms.</h1>
          <p className="mt-5 text-[1.1875rem] text-fg2">The rules for using BrutalRoast, kept short.</p>
          <p className="mt-3 text-sm text-fg2">
            <DocDate iso={LEGAL_UPDATED} prefix="Last updated " />
          </p>
          <div className="mt-14">
            <DocSections sections={TERMS} />
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
