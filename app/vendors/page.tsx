import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { VendorMark } from "@/components/models/parts";
import { VENDORS, modelsByVendor } from "@/lib/models";

export const metadata: Metadata = {
  title: "AI labs — BrutalRoast AI",
  description: "The labs behind the models we track, and which of their models can read a landing page.",
};

export default function VendorsPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-bg text-fg">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="font-mono text-sm text-brand-light">Labs</p>
          <h1 className="mt-4 text-5xl leading-[0.95] font-semibold tracking-[-0.04em] sm:text-7xl">
            {VENDORS.length} labs, one directory
          </h1>
          <ul className="mt-14 divide-y divide-line border-y border-line">
            {VENDORS.map((v) => {
              const list = modelsByVendor(v.id);
              return (
                <li key={v.id}>
                  <Link
                    href={`/vendors/${v.id}`}
                    className="group grid items-center gap-4 py-6 transition-colors hover:bg-card2/60 md:grid-cols-[minmax(0,1.2fr)_2fr_auto] md:gap-8"
                  >
                    <span className="flex items-center gap-4">
                      <VendorMark id={v.id} />
                      <span className="text-2xl font-medium tracking-tight group-hover:text-brand-light">{v.name}</span>
                    </span>
                    <span className="text-fg2">{v.blurb}</span>
                    <span className="font-mono text-sm text-fg3">
                      {list.length} {list.length === 1 ? "model" : "models"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
