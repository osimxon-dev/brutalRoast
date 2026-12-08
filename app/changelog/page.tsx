import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DocDate } from "@/components/doc-date";
import { CHANGELOG } from "@/lib/changelog";

export const metadata: Metadata = {
  title: "What's new — BrutalRoast",
  description: "What changed in BrutalRoast, newest first.",
};

export default function ChangelogPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-[44rem] px-5 py-16 sm:px-6 md:py-24">
          <h1 className="headline text-[clamp(2.75rem,6vw,4.5rem)]">What&apos;s new.</h1>
          <p className="mt-5 text-[1.1875rem] text-fg2">Changes you can see in BrutalRoast, newest first.</p>

          <ol className="mt-14 space-y-12">
            {CHANGELOG.map((e) => (
              <li key={e.date}>
                <section aria-labelledby={`changes-${e.date}`}>
                  <h2 id={`changes-${e.date}`} className="text-[1.375rem] font-semibold tracking-[-0.02em]">
                    <DocDate iso={e.date} />
                  </h2>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-[1.0625rem] leading-relaxed text-fg2">
                    {e.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              </li>
            ))}
          </ol>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
