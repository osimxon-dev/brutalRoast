"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";

const LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#test", label: "Test a headline" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/models", label: "Models" },
  { href: "/login", label: "Sign in" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-bg">
      <div className="mx-auto flex h-16 w-full max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="link-draw text-[0.95rem] font-medium text-fg">
              {l.label}
            </Link>
          ))}
          <Link href="/roast" className="btn-ink min-h-11 px-5 text-sm">
            Roast my site
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-11 items-center justify-center border-2 border-ink bg-card2 text-fg lg:hidden"
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>

      {/* Sahifa bo'ylab o'qish chizig'i: qizil ruchka izi. */}
      <span aria-hidden className="scroll-progress absolute inset-x-0 -bottom-[2px] h-[3px] bg-brand" />

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="paper-ruled fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col overflow-y-auto border-t-2 border-ink bg-bg px-5 pt-6 pb-10 lg:hidden"
        >
          <ul className="flex flex-col">
            {[...LINKS, { href: "/roast", label: "Roast my site" }].map((l, i) => (
              <li key={l.href} className="border-b-2 border-ink">
                <Link
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-16 items-baseline gap-4 py-3 pl-12"
                >
                  <span className="font-mono text-sm text-brand-deep">0{i + 1}</span>
                  <span className="display text-3xl">{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="hand mt-8 -rotate-2 pl-12 text-3xl">we&apos;ll be honest. promise.</p>
        </nav>
      )}
    </header>
  );
}
