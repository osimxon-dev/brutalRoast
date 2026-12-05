"use client";

import { useEffect, useRef } from "react";
import { useScrollProgress } from "@/lib/use-scroll-progress";

const SINS = [
  { title: "Vague headline", roast: "“The future of work” is not a product.", fix: "Say what it does and who it is for." },
  { title: "No proof", roast: "Zero logos, zero numbers, zero faces.", fix: "Three real customers above the fold." },
  { title: "Too many CTAs", roast: "Three buttons, zero decisions.", fix: "One main action per screen." },
  { title: "Buried pricing", roast: "If I need a call to see the price, I leave.", fix: "Pricing one click from the top." },
  { title: "Wall of text", roast: "Nobody reads paragraph four.", fix: "Short lines, one idea each." },
  { title: "Stock photos", roast: "The handshake. Again.", fix: "Your real product, real screens." },
  { title: "Features, no benefits", roast: "“Real-time sync.” So what?", fix: "Say what changes for the user." },
  { title: "Jargon", roast: "Your buyers don’t say “omnichannel”.", fix: "Use the words your customers use." },
];

/**
 * Katta ekranda: bo'lim balandligi lenta kengligiga teng qilinadi, vertikal scroll lentani chapga suradi.
 * Telefonda va harakat kamaytirilganda: oddiy gorizontal suriladigan qator.
 */
export function Sins() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const distance = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const wide = window.matchMedia("(min-width: 768px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    function layout() {
      if (!section || !track) return;
      if (!wide.matches || reduce.matches) {
        distance.current = 0;
        section.style.height = "";
        track.style.transform = "";
        return;
      }
      distance.current = Math.max(0, track.scrollWidth - window.innerWidth);
      section.style.height = `${distance.current + window.innerHeight}px`;
    }

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(track);
    window.addEventListener("resize", layout);
    wide.addEventListener("change", layout);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", layout);
      wide.removeEventListener("change", layout);
    };
  }, []);

  useScrollProgress(sectionRef, (p) => {
    if (!distance.current || !trackRef.current) return;
    trackRef.current.style.transform = `translate3d(${-p * distance.current}px,0,0)`;
    if (countRef.current) {
      const n = Math.min(SINS.length, 1 + Math.floor(p * SINS.length));
      countRef.current.textContent = String(n).padStart(2, "0");
    }
  });

  return (
    <section
      id="sins"
      ref={sectionRef}
      aria-labelledby="sins-title"
      className="hscroll relative border-b-2 border-ink bg-brand text-ink"
    >
      <div className="hscroll-sticky flex flex-col justify-center overflow-hidden py-16 md:sticky md:top-16 md:h-[calc(100svh-4rem)] md:py-0">
        <div className="mx-auto flex w-full max-w-[90rem] items-end justify-between gap-6 px-5 sm:px-8">
          <div>
            <p className="inline-block border-2 border-ink bg-paper px-2 py-1 font-mono text-xs font-semibold">
              What the roast looks for
            </p>
            <h2 id="sins-title" className="display mt-4 text-4xl sm:text-6xl xl:text-7xl">
              8 things it will catch
            </h2>
          </div>
          <p aria-hidden className="display hidden text-5xl tabular-nums md:block">
            <span ref={countRef}>01</span>
            <span className="text-ink/40">/08</span>
          </p>
        </div>

        <ol
          ref={trackRef}
          className="hscroll-track mt-10 flex w-max gap-6 px-5 sm:px-8 max-md:w-full max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:pb-4 md:pr-[30vw]"
        >
          {SINS.map((s, i) => (
            <li
              key={s.title}
              className="card-ink group flex h-[min(26rem,58svh)] w-[min(82vw,24rem)] shrink-0 snap-start flex-col justify-between p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="display text-7xl text-transparent [-webkit-text-stroke:2px_var(--color-ink)] group-hover:text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden className="hand text-5xl">
                  ✕
                </span>
              </div>
              <div>
                <h3 className="display-tight text-3xl">{s.title}</h3>
                <p className="hand mt-3 text-[1.65rem] leading-tight">{s.roast}</p>
              </div>
              <p className="border-t-2 border-ink pt-4 text-sm">
                <span className="font-mono text-xs font-semibold uppercase">Fix · </span>
                {s.fix}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
