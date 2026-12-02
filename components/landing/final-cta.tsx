import Link from "next/link";
import { Flame } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-24 text-center">
      <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Ready to hear the truth?</h2>
      <p className="mt-3 text-muted-foreground">It takes less than a minute.</p>
      <Link href="/roast" className={buttonVariants({ size: "lg" }) + " mt-8 h-12 px-7 text-base font-semibold"}>
        <Flame className="size-4" aria-hidden />
        Roast my site
      </Link>
    </section>
  );
}
