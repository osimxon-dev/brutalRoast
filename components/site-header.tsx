import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-ink px-3 pt-3 sm:px-6">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between rounded-2xl border-2 border-paper/25 bg-ink/90 px-4 backdrop-blur sm:px-6">
        <Link href="/" className="font-display text-xl font-extrabold tracking-tight text-paper">
          BrutalRoast<span className="text-brand">.ai</span>
        </Link>
        <nav aria-label="Asosiy" className="flex items-center gap-2 sm:gap-6">
          <Link href="/#examples" className="hidden text-sm text-paper/70 hover:text-paper sm:block">
            Examples
          </Link>
          <Link href="/#how" className="hidden text-sm text-paper/70 hover:text-paper sm:block">
            How it works
          </Link>
          <Link href="/#pricing" className="hidden text-sm text-paper/70 hover:text-paper sm:block">
            Pricing
          </Link>
          <Link
            href="/roast"
            className={buttonVariants() + " h-10 border-2 border-paper px-4 font-semibold shadow-[3px_3px_0_0_#f4efe6]"}
          >
            Roast my site
          </Link>
        </nav>
      </div>
    </header>
  );
}
