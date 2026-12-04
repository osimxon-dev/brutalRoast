"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const LINKS = [
  { href: "/models", label: "Models" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/login", label: "Sign in" },
];

const linkClass = "text-sm text-fg2 transition-colors hover:text-fg";
const focusClass = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className={`text-lg font-semibold tracking-tight text-fg ${focusClass}`}>
          BrutalRoast AI
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 sm:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`${linkClass} ${focusClass}`}>
              {l.label}
            </Link>
          ))}
          <Link href="/roast" className={buttonVariants() + ` h-9 rounded-lg px-4 font-semibold ${focusClass}`}>
            Roast my site
          </Link>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex size-10 items-center justify-center rounded-lg text-fg sm:hidden ${focusClass}`}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-bg px-4 py-3 sm:hidden">
          <ul className="flex flex-col">
            {[...LINKS, { href: "/roast", label: "Roast my site" }].map((l, i) => (
              <li key={l.href}>
                <Link
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3 text-base text-fg ${focusClass}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
