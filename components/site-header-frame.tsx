"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import type { NavLink, NavMenu } from "@/lib/site-nav";
import { DesktopMenu } from "@/components/header/desktop-menu";
import { MobileMenu } from "@/components/header/mobile-menu";

/**
 * Butun kenglikdagi 48px header paneli (spec 9-10). Server qismlari (logo, akkaunt holati) prop bilan keladi.
 * Shisha <header> ning o'zida emas, ichki panelda: backdrop-filter fixed mobil menyu uchun "quti" yaratib qo'yardi.
 * Kompyuterdagi menyu 768px (md) dan boshlanadi, undan torda mobil menyu: "(min-width: 768px)".
 */
export function SiteHeaderFrame({
  logo,
  menus,
  links,
  accountHeader,
  accountMenu,
}: {
  logo: ReactNode;
  menus: NavMenu[];
  links: NavLink[];
  accountHeader: ReactNode;
  accountMenu: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  // Scroll: sahifa progressi (ingichka chiziq) va pastga tushganda header chizig'i. Faqat CSS o'zgaruvchi/atribut, React qayta render qilinmaydi.
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    let frame = 0;
    function measure() {
      frame = 0;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      bar.style.setProperty("--scroll-p", (max > 0 ? Math.min(1, Math.max(0, y / max)) : 0).toFixed(4));
      bar.toggleAttribute("data-scrolled", y > 8);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      // Fokus header'dan tashqaridagi elementga o'tsa (Tab bilan sahifaga), menyu yopiladi.
      // relatedTarget null bo'lsa yopilmaydi: Safari/Firefox havolani bosganda fokuslamaydi, bosish yo'qolmasin.
      onBlur={(e) => {
        const next = e.relatedTarget as Node | null;
        if (open && next && !headerRef.current?.contains(next)) setOpen(false);
      }}
      className="sticky top-0 z-40"
    >
      <div ref={barRef} className="glass-bar relative z-10">
        <div className="mx-auto flex h-12 w-full max-w-[80rem] items-center justify-between gap-2 px-5 lg:gap-4 sm:px-6 lg:px-10">
          {logo}
          <DesktopMenu menus={menus} links={links} anchor={barRef} />
          <div className="hidden items-center gap-3 md:flex">
            {accountHeader}
            <Link
              href="/roast"
              // Ko'rinishi 32px, bosiladigan joy ::before bilan 44px.
              className="btn-primary relative min-h-8 px-3 text-sm lg:px-4 before:absolute before:inset-x-0 before:-inset-y-1.5 before:content-['']"
            >
              Roast my page
            </Link>
          </div>
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="-mr-2.5 inline-flex size-11 items-center justify-center text-fg md:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
        <div className="scroll-progress" aria-hidden />
      </div>

      <MobileMenu open={open} onClose={close} menus={menus} links={links} account={accountMenu} />
    </header>
  );
}
