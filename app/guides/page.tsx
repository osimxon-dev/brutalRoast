import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides — BrutalRoast",
  description: "Short guides to the parts of a landing page a roast looks at first.",
};

export default function GuidesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-[80rem] px-5 py-16 sm:px-6 lg:px-10 md:py-24">
          <h1 className="headline text-[clamp(2.75rem,6vw,4.5rem)]">Guides.</h1>
          <p className="mt-5 max-w-2xl text-[1.1875rem] text-fg2">
            Short, practical notes on the parts of a landing page a roast looks at first. Read one, fix your page, then
            roast it again.
          </p>

          <ul className="mt-14 grid gap-5 sm:grid-cols-2 md:mt-20">
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="card flex h-full flex-col p-7 transition-colors hover:bg-bg2"
                >
                  <h2 className="text-[1.375rem] font-semibold tracking-[-0.02em]">{g.title}</h2>
                  <p className="mt-3 flex-1 text-fg2">{g.summary}</p>
                  <span className="link-more mt-6">
                    Read the guide
                    <ChevronRight className="size-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-20 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/roast" className="btn-primary">
              Roast my page
            </Link>
            <Link href="/how-it-works" className="link-more">
              How a roast works
              <ChevronRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
