import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const PRODUCT = [
  { href: "/roast", label: "Roast my site" },
  { href: "/#examples", label: "Sample roasts" },
  { href: "/#how", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/models", label: "AI models" },
  { href: "/vendors", label: "AI labs" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t border-line bg-bg2 text-fg">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 pt-16 pb-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="text-2xl font-semibold tracking-tight">
            BrutalRoast<span className="text-brand-light">.ai</span>
          </Link>
          <p className="mt-4 max-w-sm text-fg2">Honest feedback on your landing page, and the exact copy to fix it.</p>
          <Link href="/roast" className={buttonVariants() + " btn-glow mt-6 h-11 rounded-lg px-5 font-semibold"}>
            Roast my site
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <nav aria-label="Product">
          <p className="text-sm text-fg3">Product</p>
          <ul className="mt-4 space-y-3">
            {PRODUCT.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-fg2 transition-colors hover:text-brand-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm text-fg3">Good to know</p>
          <ul className="mt-4 space-y-3 text-fg2">
            <li>Free roast, no signup</li>
            <li>$5 per fix blueprint, one-time</li>
            <li>Public pages only</li>
            <li>AI feedback is opinionated. Test your changes.</li>
          </ul>
        </div>
      </div>

      <div aria-hidden className="mx-auto w-full max-w-7xl px-4 select-none sm:px-6">
        <p className="-mb-[0.1em] text-[17vw] leading-[0.8] font-semibold tracking-tighter text-line md:text-[13rem]">
          {"BrutalRoast".split("").map((c, i) => (
            <span key={i} className="inline-block transition-colors duration-300 hover:text-brand">
              {c}
            </span>
          ))}
        </p>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-sm text-fg3 sm:flex-row sm:px-6">
          <p>© BrutalRoast AI</p>
          <p>Made for founders who can take it</p>
        </div>
      </div>
    </footer>
  );
}
