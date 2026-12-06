"use client";

import { useEffect, useRef, type CSSProperties, type FocusEvent, type MouseEvent, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { RoastForm } from "@/components/landing/roast-form";
import { zoomFrame } from "@/lib/report-zoom";
import { useScrollProgress } from "@/lib/use-scroll-progress";

type Geometry = { lift: number; overflow: number; minScale: number; motion: boolean };

/**
 * Hero va asosiy lahza bitta pin qilingan sahnada (spec 8-bo'lim).
 * Boshida: sarlavha, forma va pastda kichik hisobot kartasi. Scroll bilan hero yo'qoladi, karta kattalashadi,
 * keyin baho, 3 ta xato va qulflangan qism chiqadi. React qayta render qilinmaydi: faqat CSS o'zgaruvchilari.
 */
export function Hero({ score, children }: { score: number; children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const geo = useRef<Geometry>({ lift: 0, overflow: 0, minScale: 0.85, motion: false });
  const progress = useRef(0);

  function apply(p: number) {
    const el = sectionRef.current;
    const g = geo.current;
    if (!el || !g.motion) return;
    const f = zoomFrame(p, { minScale: g.minScale, score });
    const s = el.style;
    const [si, sd] = f.scoreValue.toFixed(1).split(".");
    s.setProperty("--p", p.toFixed(4));
    s.setProperty("--hero-o", f.heroOpacity.toFixed(3));
    s.setProperty("--hero-y", `${f.heroY.toFixed(1)}px`);
    s.setProperty("--card-s", f.cardScale.toFixed(4));
    s.setProperty("--card-y", `${(-g.lift * f.grow - g.overflow * f.contentShift).toFixed(1)}px`);
    s.setProperty("--score-o", f.scoreOpacity.toFixed(3));
    s.setProperty("--si", si);
    s.setProperty("--sd", sd);
    f.points.forEach((v, i) => s.setProperty(`--pt-${i}`, v.toFixed(3)));
    s.setProperty("--lock-o", f.lockedOpacity.toFixed(3));
    // Yo'qolgan hero matni kartaga tegishli bosishlarni ushlamasin.
    if (heroRef.current) heroRef.current.style.pointerEvents = f.heroOpacity < 0.05 ? "none" : "";
  }

  useScrollProgress(
    sectionRef,
    (p) => {
      progress.current = p;
      apply(p);
    },
    "pin",
  );

  // Geometriya: karta qancha ko'tariladi va ekranga sig'masa qancha suriladi. O'lcham o'zgarganda qayta o'lchanadi.
  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const stage = card?.parentElement;
    if (!section || !card || !stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    function measure() {
      if (!section || !card || !stage) return;
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const headerSpace =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-space")) * rem || 64;
      const finalTop = headerSpace + 16;
      const minScale = parseFloat(getComputedStyle(section).getPropertyValue("--zoom-s0")) || 0.85;
      geo.current = {
        lift: card.offsetTop - finalTop,
        overflow: Math.max(0, card.offsetHeight - (stage.clientHeight - finalTop - 24)),
        minScale,
        motion: !reduce.matches,
      };
      if (geo.current.motion) apply(progress.current);
    }

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    ro.observe(card);
    reduce.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      reduce.removeEventListener("change", measure);
    };
    // apply/score bir xil qoladi; faqat bir marta ulanadi.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function sectionBounds() {
    const section = sectionRef.current!;
    const top = window.scrollY + section.getBoundingClientRect().top;
    return { top, range: section.offsetHeight - window.innerHeight };
  }

  // Klaviatura: ko'rinmay qolgan qismga fokus tushsa, sahna o'sha holatga o'tadi.
  // Brauzer fokusdagi elementni o'zi ham ko'rinishga suradi, shuning uchun bizniki keyingi kadrda.
  function onFocus(e: FocusEvent<HTMLElement>) {
    if (!geo.current.motion) return;
    const inHero = heroRef.current?.contains(e.target);
    const inCard = cardRef.current?.contains(e.target);
    requestAnimationFrame(() => {
      // overflow: clip'ni bilmaydigan brauzerlarda sahna ichidan surilgan bo'lishi mumkin.
      const stage = cardRef.current?.parentElement;
      if (stage) stage.scrollTop = 0;
      const { top, range } = sectionBounds();
      // progress.current hali eski bo'lishi mumkin: holatni hozirgi scroll'dan hisoblaymiz.
      const p = Math.min(1, Math.max(0, (window.scrollY - top) / Math.max(1, range)));
      if (inHero && p > 0.05) window.scrollTo({ top, behavior: "instant" });
      else if (inCard && p < 0.92) window.scrollTo({ top: top + range, behavior: "instant" });
    });
  }

  // "See an example": scroll'ni boshlaydi va lahzani oxirigacha ko'rsatadi.
  function onExample(e: MouseEvent<HTMLAnchorElement>) {
    if (!geo.current.motion) return;
    e.preventDefault();
    const { top, range } = sectionBounds();
    window.scrollTo({ top: top + range * 0.9, behavior: "smooth" });
  }

  const [si, sd] = score.toFixed(1).split(".");

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      onFocus={onFocus}
      className="zoom"
      style={{ "--si": si, "--sd": sd } as CSSProperties}
    >
      <div className="zoom-stage">
        <div ref={heroRef} className="zoom-hero mx-auto w-full max-w-[64rem] px-5 text-center sm:px-6">
          <h1 id="hero-title" className="headline text-[clamp(2.75rem,7.6vw,5.75rem)] tracking-[-0.045em]">
            Every reason people leave.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[clamp(1.1875rem,2.2vw,1.5rem)] leading-snug tracking-[-0.02em] text-fg2">
            Paste a URL. Get a score out of 10 and the exact fix.
          </p>
          <div className="mx-auto mt-8 max-w-xl">
            <RoastForm />
          </div>
          <a href="#example" onClick={onExample} className="link-more mt-2 text-[1.0625rem]">
            See an example
            <ChevronRight className="size-4" />
          </a>
        </div>
        <div ref={cardRef} className="zoom-card mx-auto w-[calc(100%-2rem)] max-w-[1100px] md:w-[92%]">
          {children}
        </div>
      </div>
    </section>
  );
}
