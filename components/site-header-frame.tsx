"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";

type NavLink = { href: string; label: string };

/**
 * Suzuvchi shisha kapsula va mobil menyu. Server qismlari (logo, desktop menyu, akkaunt holati) prop bilan keladi.
 * Panel kapsuladan tashqarida turadi: backdrop-filter fixed elementlar uchun o'z "qutisini" yaratadi.
 */
export function SiteHeaderFrame({
  logo,
  nav,
  links,
  account,
}: {
  logo: ReactNode;
  nav: ReactNode;
  links: NavLink[];
  account: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const wide = window.matchMedia("(min-width: 640px)");

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onWide() {
      if (wide.matches) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      // Fokus header'dan tashqaridagi elementga o'tsa (Tab bilan sahifaga), menyu yopiladi.
      // relatedTarget null bo'lsa yopilmaydi: Safari/Firefox havolani bosganda fokuslamaydi, bosish yo'qolmasin.
      onBlur={(e) => {
        const next = e.relatedTarget as Node | null;
        if (open && next && !headerRef.current?.contains(next)) setOpen(false);
      }}
      className="pointer-events-none sticky top-3 z-40 mt-3 px-3 sm:px-4"
    >
      <div className="glass-capsule pointer-events-auto relative z-10 mx-auto flex h-[3.25rem] w-full max-w-[64rem] items-center justify-between gap-3 rounded-full pr-1.5 pl-5">
        {logo}
        {nav}
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-11 items-center justify-center rounded-full text-fg sm:hidden"
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          // Havolalardan tashqaridagi bo'sh joyga bosish menyuni yopadi.
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
          className="pointer-events-auto fixed inset-0 overflow-y-auto bg-bg px-8 pt-28 pb-12 sm:hidden"
        >
          <nav aria-label="Mobile">
            <ul className="flex flex-col gap-1">
              {links.map((l, i) => (
                <li key={l.href}>
                  <Link
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="headline inline-flex min-h-14 items-center text-[2rem] text-fg"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 border-t border-line pt-6">{account}</div>
        </div>
      )}
    </header>
  );
}
