import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const PRODUCT = [
  { href: "/roast", label: "Roast my site" },
  { href: "/#examples", label: "Sample roasts" },
  { href: "/#how", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t-2 border-ink bg-paper text-ink">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 pt-16 pb-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="font-display text-2xl font-extrabold tracking-tight">
            BrutalRoast<span className="bg-brand px-1 text-ink">.ai</span>
          </Link>
          <p className="mt-4 max-w-sm text-ink/70">
            Honest feedback on your landing page, and the exact copy to fix it.
          </p>
          <Link
            href="/roast"
            className={
              buttonVariants() + " mt-6 h-12 border-2 border-ink px-6 text-base font-bold shadow-[4px_4px_0_0_#09090b]"
            }
          >
            Roast my site
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <nav aria-label="Product">
          <p className="font-mono text-sm text-ink/60">Product</p>
          <ul className="mt-4 space-y-3">
            {PRODUCT.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-medium underline-offset-4 hover:underline hover:decoration-brand hover:decoration-2">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-sm text-ink/60">Good to know</p>
          <ul className="mt-4 space-y-3 text-ink/80">
            <li>Free roast, no signup</li>
            <li>$5 per fix blueprint, one-time</li>
            <li>Public pages only</li>
            <li>AI feedback is opinionated. Test your changes.</li>
          </ul>
        </div>
      </div>

      <div aria-hidden className="mx-auto w-full max-w-7xl select-none px-4 sm:px-6">
        <p className="font-display -mb-[0.1em] text-[17vw] leading-[0.8] font-extrabold tracking-tighter text-ink md:text-[13rem]">
          BrutalRoast
        </p>
      </div>

      <div className="border-t-2 border-ink bg-ink text-paper/70">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-sm sm:flex-row sm:px-6">
          <p>© BrutalRoast AI</p>
          <p className="font-mono">Made for founders who can take it</p>
        </div>
      </div>
    </footer>
  );
}
