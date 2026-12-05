import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FooterWordmark } from "@/components/footer-wordmark";

const PRODUCT = [
  { href: "/roast", label: "Roast my site" },
  { href: "/#how", label: "How it works" },
  { href: "/#test", label: "Test a headline" },
  { href: "/#sins", label: "What it catches" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
];
const MODELS = [
  { href: "/models", label: "AI models" },
  { href: "/vendors", label: "AI labs" },
];

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-ink text-paper">
      <div className="mx-auto grid w-full max-w-[90rem] gap-12 px-5 pt-20 pb-12 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="display-tight text-3xl sm:text-4xl">
            Honest feedback on your landing page, and the exact copy to fix it.
          </p>
          <Link href="/roast" className="btn-red mt-8">
            Roast my site
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <nav aria-label="Product" className="md:col-span-3 md:col-start-7">
          <p className="font-mono text-xs text-paper/60 uppercase">Product</p>
          <ul className="mt-4 space-y-1">
            {PRODUCT.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-draw inline-flex min-h-11 items-center text-lg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <nav aria-label="Models">
            <p className="font-mono text-xs text-paper/60 uppercase">Models</p>
            <ul className="mt-4 space-y-1">
              {MODELS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-draw inline-flex min-h-11 items-center text-lg">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-8 font-mono text-xs text-paper/60 uppercase">Good to know</p>
          <ul className="mt-4 space-y-2 text-paper/80">
            <li>$5 per fix blueprint, one-time</li>
            <li>Public pages only</li>
            <li>AI feedback is opinionated. Test your changes.</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-8">
        <FooterWordmark />
      </div>

      <div className="mt-6 border-t-2 border-paper/20">
        <div className="mx-auto flex w-full max-w-[90rem] flex-col justify-between gap-2 px-5 py-5 font-mono text-xs text-paper/60 sm:flex-row sm:px-8">
          <p>© BrutalRoast AI</p>
          <p>Made for founders who can take it</p>
        </div>
      </div>
    </footer>
  );
}
