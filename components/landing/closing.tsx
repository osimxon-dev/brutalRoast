import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Faq } from "@/components/landing/faq";
import { RoastForm } from "@/components/landing/roast-form";
import { MODELS, VENDORS, liveModel } from "@/lib/models";

/** Yakun: modellar haqida bir qator, FAQ va oxirgi CTA (spec 8-bo'lim, 5-qism). */
export function Closing() {
  const live = liveModel();
  return (
    <>
      <section aria-label="Models" className="mx-auto w-full max-w-[64rem] px-5 sm:px-6">
        <div className="card px-8 py-10 md:px-12 md:py-14">
          <p className="max-w-3xl text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.03em]">
            Roasts are written by {live.name}.{" "}
            <span className="text-fg2">
              We track {MODELS.length} models from {VENDORS.length} labs.
            </span>
          </p>
          <Link href="/models" className="link-more mt-4 text-[1.0625rem]">
            Compare models
            <ChevronRight className="size-4" />
          </Link>
        </div>
      </section>

      <Faq />

      <section
        aria-labelledby="cta-title"
        className="mx-auto w-full max-w-[64rem] px-5 pb-28 text-center sm:px-6 md:pb-40"
      >
        <h2 id="cta-title" className="headline text-[clamp(2.25rem,5vw,3.75rem)]">
          Find out what visitors already think.
        </h2>
        <p className="mt-4 text-[1.1875rem] text-fg2">Public pages only. Free account required.</p>
        <div className="mx-auto mt-10 max-w-xl">
          <RoastForm />
        </div>
      </section>
    </>
  );
}
