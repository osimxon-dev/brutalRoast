import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 pt-20 pb-24 text-center sm:pt-32">
      <p className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
        AI landing page critique · results in seconds
      </p>
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
        Your landing page is <span className="text-danger">losing money.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground text-balance">
        Paste your URL and get a brutally honest roast of your page, a score out of 10, and the exact copy to fix it.
      </p>
      <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
        <Link href="/roast" className={buttonVariants({ size: "lg" }) + " h-12 px-7 text-base font-semibold"}>
          Roast my site 🔥
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        <a href="#examples" className="px-4 py-3 text-sm text-muted-foreground hover:text-foreground">
          See sample roasts
        </a>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">Free roast. No signup.</p>
    </section>
  );
}
