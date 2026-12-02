import Link from "next/link";
import { Flame } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <Flame className="size-5 text-brand" aria-hidden />
          BrutalRoast<span className="text-brand">AI</span>
        </Link>
        <nav aria-label="Asosiy" className="flex items-center gap-1 sm:gap-4">
          <Link href="/#how" className="hidden px-2 text-sm text-muted-foreground hover:text-foreground sm:block">
            How it works
          </Link>
          <Link href="/#pricing" className="hidden px-2 text-sm text-muted-foreground hover:text-foreground sm:block">
            Pricing
          </Link>
          <Link href="/#faq" className="hidden px-2 text-sm text-muted-foreground hover:text-foreground sm:block">
            FAQ
          </Link>
          <Link href="/roast" className={buttonVariants({ size: "default" })}>
            Roast my site
          </Link>
        </nav>
      </div>
    </header>
  );
}
