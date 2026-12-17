"use client";

import { useEffect, useRef, type CSSProperties, type FocusEvent, type MouseEvent, type PointerEvent, type ReactNode } from "react";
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

  // Sichqoncha hisobot ustida: baho va xulosa ozgina siljiydi (faqat sichqoncha; CSS faqat harakat ruxsat etilganda ishlatadi).
  const pointerFrame = useRef(0);
  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const card = cardRef.current;
    const sec = sectionRef.current;
    if (!card || !sec) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = requestAnimationFrame(() => {
      const r = card.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, ((clientX - r.left) / r.width) * 2 - 1));
      const y = Math.max(-1, Math.min(1, ((clientY - r.top) / r.height) * 2 - 1));
      sec.style.setProperty("--px", x.toFixed(3));
      sec.style.setProperty("--py", y.toFixed(3));
    });
  }
  function onPointerLeave() {
    cancelAnimationFrame(pointerFrame.current);
    sectionRef.current?.style.setProperty("--px", "0");
    sectionRef.current?.style.setProperty("--py", "0");
  }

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
      <div className="zoom-stage pt-[calc(var(--header-space)+2rem)] md:pt-[calc(var(--header-space)+3rem)]">
        <div ref={heroRef} className="zoom-hero mx-auto w-full max-w-[80rem] px-5 text-center sm:px-6 lg:px-10">
          <h1
            id="hero-title"
            style={{ "--i": 0 } as CSSProperties}
            className="headline rise text-5xl md:text-7xl lg:text-8xl tracking-[-0.05em]"
          >
            Every reason people{" "}
            <span className="mark">
              leave
              <svg className="mark-ring" viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden>
                <path
                  pathLength={1}
                  vectorEffect="non-scaling-stroke"
                  d="M 30 66 C 20 30, 90 10, 160 10 C 240 10, 296 32, 290 62 C 284 96, 210 112, 140 110 C 70 108, 10 92, 22 52"
                />
              </svg>
            </span>
            .
          </h1>
          <p
            style={{ "--i": 1 } as CSSProperties}
            className="rise mx-auto mt-4 max-w-2xl text-lg md:text-xl leading-snug tracking-[-0.02em] text-fg2"
          >
            Paste a URL. Get a score out of 10 and the exact fix.
          </p>
          <div style={{ "--i": 2 } as CSSProperties} className="rise mx-auto mt-6 max-w-2xl md:mt-8">
            <RoastForm />
          </div>
          <a
            href="#example"
            onClick={onExample}
            style={{ "--i": 3 } as CSSProperties}
            className="link-more rise mt-2 text-base"
          >
            See an example
            <ChevronRight className="size-4" />
          </a>
        </div>
        <div
          ref={cardRef}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          className="zoom-card mx-auto mt-8 w-[calc(100%_-_2.5rem)] max-w-[75rem] sm:w-[calc(100%_-_3rem)] lg:mt-10 lg:w-[calc(100%_-_5rem)]">
          {children}
        </div>
      </div>
    </section>
  );
}
