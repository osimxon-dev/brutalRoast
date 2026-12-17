"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getLenis } from "@/components/smooth-scroll";
import type { NavLink, NavMenu } from "@/lib/site-nav";

type Props = { open: boolean; onClose: () => void; menus: NavMenu[]; links: NavLink[]; account: ReactNode };

/**
 * 768px dan tor ekranlar uchun to'liq ekranli menyu (spec 10-bo'lim). 1-daraja: bo'limlar va havolalar;
 * 2-daraja: tanlangan bo'limning guruhlari va "Back". Yopiq bo'lsa hech narsa chizmaydi.
 */
export function MobileMenu(props: Props) {
  if (!props.open) return null;
  // Har ochilishda holat yangidan boshlanadi (1-daraja).
  return <MenuSheet {...props} />;
}

function MenuSheet({ onClose, menus, links, account }: Props) {
  const [section, setSection] = useState<string | null>(null);
  const firstRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const sectionRefs = useRef(new Map<string, HTMLButtonElement>());
  const [returnTo, setReturnTo] = useState<string | null>(null);

  useEffect(() => {
    firstRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    const wide = window.matchMedia("(min-width: 768px)");

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    function onWide() {
      if (wide.matches) onClose();
    }
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = prev;
      getLenis()?.start();
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [onClose]);

  // Bo'lim ochilsa fokus "Back" ga; orqaga qaytilsa o'sha bo'lim tugmasiga.
  useEffect(() => {
    if (section) backRef.current?.focus();
    else if (returnTo) sectionRefs.current.get(returnTo)?.focus();
  }, [section, returnTo]);

  const current = menus.find((m) => m.label === section);

  return (
    <div
      id="mobile-menu"
      // Havolalardan tashqaridagi bo'sh joyga bosish menyuni yopadi.
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      data-lenis-prevent
      className="fixed inset-0 overflow-y-auto bg-bg px-5 pt-16 pb-8 sm:px-6 md:hidden"
    >
      {current ? (
        <nav
          key={current.label}
          aria-labelledby="mobile-menu-section"
          className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-6 motion-safe:duration-200"
        >
          <button
            ref={backRef}
            type="button"
            onClick={() => {
              setReturnTo(current.label);
              setSection(null);
            }}
            className="-ml-1 inline-flex min-h-11 items-center gap-1 text-[0.9375rem] text-fg2 hover:text-fg"
          >
            <ChevronLeft className="size-4" aria-hidden />
            Back
          </button>
          <h2 id="mobile-menu-section" className="headline mt-2 text-[2rem] text-fg">
            {current.label}
          </h2>
          <div className="mt-5 space-y-6">
            {current.groups.map((g) => (
              <div key={g.heading}>
                <p className="text-sm text-fg2">{g.heading}</p>
                <ul className="mt-1">
                  {g.links.map((l) => (
                    <li key={`${l.label}${l.href}`}>
                      <Link
                        href={l.href}
                        onClick={onClose}
                        className="inline-flex min-h-11 w-full flex-wrap items-center text-lg font-semibold text-fg"
                      >
                        {l.label}
                        {l.note && <span className="ml-2 text-sm font-normal text-fg2">{l.note}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      ) : (
        <nav
          aria-label="Mobile"
          className={returnTo ? "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-left-6 motion-safe:duration-200" : undefined}
        >
          <ul className="flex flex-col divide-y divide-line">
            {menus.map((m, i) => (
              <li key={m.label}>
                <button
                  ref={(el) => {
                    if (i === 0) firstRef.current = el;
                    if (el) sectionRefs.current.set(m.label, el);
                    else sectionRefs.current.delete(m.label);
                  }}
                  type="button"
                  onClick={() => setSection(m.label)}
                  className="headline flex min-h-14 w-full items-center justify-between text-3xl text-fg"
                >
                  {m.label}
                  <ChevronRight className="size-6 text-fg2" aria-hidden />
                </button>
              </li>
            ))}
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={onClose} className="headline inline-flex min-h-14 w-full items-center text-3xl text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/roast" onClick={onClose} className="btn-primary mt-6 w-full">
            Roast my page
          </Link>
          <div className="mt-6 border-t border-line pt-6">{account}</div>
        </nav>
      )}
    </div>
  );
}
