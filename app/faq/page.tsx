import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FaqList } from "@/components/faq-list";
import { FAQ_GROUPS } from "@/lib/faq";

export const metadata: Metadata = {
  title: "FAQ — BrutalRoast",
  description: "Answers about the roast, accounts and limits, what we store and when payments go live.",
};

export default function FaqPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-[80rem] px-5 py-16 sm:px-6 lg:px-10 md:py-24">
          <h1 className="headline text-[clamp(2.75rem,6vw,4.5rem)]">Questions and answers.</h1>
          <div className="mt-14 space-y-20 md:mt-20 md:space-y-24">
            {FAQ_GROUPS.map((g) => (
              <section key={g.id} aria-labelledby={`faq-${g.id}`}>
                <h2 id={`faq-${g.id}`} className="text-[1.75rem] font-semibold tracking-[-0.03em]">
                  {g.title}
                </h2>
                <div className="mt-6">
                  <FaqList items={g.items} />
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
