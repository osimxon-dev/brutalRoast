import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 px-3 pt-3 sm:px-6">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between rounded-2xl border border-line bg-bg2/80 px-4 backdrop-blur-md sm:px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight text-fg">
          BrutalRoast<span className="text-brand-light">.ai</span>
        </Link>
        <nav aria-label="Asosiy" className="flex items-center gap-2 sm:gap-6">
          <Link href="/#examples" className="hidden text-sm text-fg2 transition-colors hover:text-fg sm:block">
            Examples
          </Link>
          <Link href="/#how" className="hidden text-sm text-fg2 transition-colors hover:text-fg sm:block">
            How it works
          </Link>
          <Link href="/models" className="hidden text-sm text-fg2 transition-colors hover:text-fg sm:block">
            Models
          </Link>
          <Link href="/#pricing" className="hidden text-sm text-fg2 transition-colors hover:text-fg sm:block">
            Pricing
          </Link>
          <Link href="/roast" className={buttonVariants() + " btn-glow h-9 rounded-lg px-4 font-semibold"}>
            Roast my site
          </Link>
        </nav>
      </div>
    </header>
  );
}
