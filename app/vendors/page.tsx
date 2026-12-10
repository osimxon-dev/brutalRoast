import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { VendorMark } from "@/components/models/parts";
import { VENDORS, modelsByVendor } from "@/lib/models";

export const metadata: Metadata = {
  title: "AI labs — BrutalRoast",
  description: "The labs behind the models we track, and which of their models can read a landing page.",
};

export default function VendorsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-[80rem] px-5 py-16 sm:px-6 lg:px-10 md:py-24">
          <h1 className="headline text-[clamp(2.75rem,6vw,4.5rem)]">{VENDORS.length} labs, one directory.</h1>
          <ul className="card mt-14 divide-y divide-line overflow-hidden">
            {VENDORS.map((v) => {
              const list = modelsByVendor(v.id);
              return (
                <li key={v.id}>
                  <Link
                    href={`/vendors/${v.id}`}
                    className="grid items-center gap-3 px-5 py-6 transition-colors hover:bg-line/30 sm:px-6 md:grid-cols-[minmax(0,1.2fr)_2fr_auto] md:gap-8"
                  >
                    <span className="flex items-center gap-4">
                      <VendorMark id={v.id} />
                      <span className="text-xl font-semibold tracking-[-0.02em]">{v.name}</span>
                    </span>
                    <span className="text-fg2">{v.blurb}</span>
                    <span className="text-sm text-fg2">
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
