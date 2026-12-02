import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { RoastMock } from "@/components/landing/roast-mock";

export function Hero() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div>
          <h1 className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight text-balance sm:text-7xl xl:text-8xl">
            Your landing page is{" "}
            <span className="relative inline-block text-brand">
              losing money.
              <svg
                aria-hidden
                className="absolute -bottom-2 left-0 h-3 w-full"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                fill="none"
              >
                <path d="M2 8C40 2 80 11 120 5s58 2 78-1" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-paper/70 sm:text-xl">
            Paste your URL. An AI reads your page like a stranger would, scores it out of 10 and tells you exactly what
            to rewrite.
          </p>
          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              href="/roast"
              className={
                buttonVariants({ size: "lg" }) +
                " h-14 border-2 border-paper px-8 text-lg font-bold shadow-[5px_5px_0_0_#f4efe6] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_0_#f4efe6]"
              }
            >
              Roast my site
              <ArrowRight className="size-5" aria-hidden />
            </Link>
            <Link href="/#examples" className="text-paper/70 underline decoration-2 underline-offset-4 hover:text-paper">
              See sample roasts
            </Link>
          </div>
          <p className="mt-6 font-mono text-sm text-paper/50">Free roast · No signup · About 20 seconds</p>
        </div>
        <RoastMock />
      </div>
    </section>
  );
}
