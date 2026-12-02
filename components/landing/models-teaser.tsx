import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/landing/reveal";
import { MODELS, VENDORS, liveModel, modelsByVendor } from "@/lib/models";

export function ModelsTeaser() {
  const live = liveModel();
  return (
    <section id="models" className="scroll-mt-16 border-t border-line bg-bg text-fg">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <h2 className="text-4xl font-semibold tracking-[-0.03em] sm:text-7xl">
            Which <span className="font-serif font-normal text-brand-light">model</span> reads your page
          </h2>
          <p className="mt-6 max-w-md text-lg text-fg2">
            Today {live.name} writes every roast. We track {MODELS.length} models from {VENDORS.length} labs, so you
            can see which ones read screenshots and which only read text.
          </p>
          <Link href="/models" className={buttonVariants({ size: "lg" }) + " btn-glow mt-8 h-12 rounded-xl px-6 font-semibold"}>
            Browse all models
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>

        <Reveal delay={120}>
          <ul className="divide-y divide-line border-y border-line">
            {VENDORS.map((v) => {
              const list = modelsByVendor(v.id);
              return (
                <li key={v.id}>
                  <Link
                    href={`/vendors/${v.id}`}
                    className="group flex items-center justify-between gap-6 py-4 transition-colors hover:text-brand-light"
                  >
                    <span className="text-xl font-medium tracking-tight">{v.name}</span>
                    <span className="truncate text-sm text-fg3">{list.map((m) => m.name).join(" · ")}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
