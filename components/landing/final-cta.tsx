import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="border-t-2 border-paper/15 bg-ink text-paper">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-8 px-4 py-24 sm:px-6 sm:py-32">
        <h2 className="max-w-4xl font-display text-5xl leading-[0.95] font-extrabold tracking-tight text-balance sm:text-8xl">
          Go on. Paste the URL.
        </h2>
        <Link
          href="/roast"
          className={
            buttonVariants({ size: "lg" }) +
            " h-14 border-2 border-paper px-8 text-lg font-bold shadow-[5px_5px_0_0_#f4efe6]"
          }
        >
          Roast my site
          <ArrowRight className="size-5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
