import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-bg text-fg">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_20%_60%,rgb(139_92_246/0.16),transparent_70%)]"
      />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-start gap-8 px-4 py-24 sm:px-6 sm:py-32">
        <h2 className="max-w-4xl text-5xl leading-[0.95] font-semibold tracking-[-0.04em] text-balance sm:text-8xl">
          Go on. Paste the URL.
        </h2>
        <Link href="/roast" className={buttonVariants({ size: "lg" }) + " btn-glow h-14 rounded-xl px-8 text-lg font-semibold"}>
          Roast my site
          <ArrowRight className="size-5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
