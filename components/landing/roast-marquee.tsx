"use client";

import { useEffect, useRef } from "react";

const RED_TAPE = [
  "Gorgeous animations, zero proof",
  "Pricing is three clicks deep",
  "Three CTAs. Pick one",
  "Your hero says nothing",
];
const INK_TAPE = [
  "Revolutionizing what, exactly?",
  "Stock photo handshake spotted",
  "Wall of text. Nobody reads it",
  "Mobile is an afterthought",
];

function Track({ items, trackRef }: { items: string[]; trackRef: React.RefObject<HTMLDivElement | null> }) {
  // Ikki nusxa: birinchisi chapdan chiqqanda ikkinchisi uning o'rnini egallaydi.
  return (
    <div ref={trackRef} className="flex w-max will-change-transform">
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
          {items.map((t) => (
            <li key={t} className="flex items-center gap-6 pr-6 whitespace-nowrap">
              <span className="display text-2xl sm:text-4xl">{t}</span>
              <span aria-hidden className="hand text-4xl leading-none sm:text-5xl">
                ✕
              </span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/**
 * Ikki kesishgan lenta. Tinch turganda sekin suriladi; scroll tezlashsa ular ham tezlashadi,
 * yo'nalishi scroll yo'nalishiga qarab almashadi va lenta biroz qiyshayadi.
 */
export function RoastMarquee() {
  const rootRef = useRef<HTMLDivElement>(null);
  const redRef = useRef<HTMLDivElement>(null);
  const inkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    if (!root) return;

    let visible = false;
    let frame = 0;
    let prevTime = performance.now();
    let lastScroll = window.scrollY;
    let velocity = 0; // px/ms, silliqlangan
    let dir = 1;
    let xRed = 0;
    let xInk = 0;

    function wrap(x: number, el: HTMLDivElement | null) {
      const half = (el?.scrollWidth ?? 0) / 2;
      if (!half) return x;
      return ((x % half) + half) % half;
    }

    function tick(now: number) {
      const dt = Math.min(64, now - prevTime);
      prevTime = now;
      const sy = window.scrollY;
      const raw = (sy - lastScroll) / Math.max(1, dt);
      lastScroll = sy;
      velocity += (raw - velocity) * 0.12;
      if (Math.abs(raw) > 0.05) dir = raw > 0 ? 1 : -1;

      const speed = (0.05 + Math.min(2.2, Math.abs(velocity)) * 0.9) * dt * dir;
      xRed = wrap(xRed + speed, redRef.current);
      xInk = wrap(xInk + speed, inkRef.current);
      const skew = Math.max(-10, Math.min(10, velocity * 6));

      if (redRef.current) redRef.current.style.transform = `translate3d(${-xRed}px,0,0) skewX(${-skew}deg)`;
      if (inkRef.current) inkRef.current.style.transform = `translate3d(${xInk - (inkRef.current.scrollWidth / 2)}px,0,0) skewX(${skew}deg)`;

      frame = visible ? requestAnimationFrame(tick) : 0;
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !frame) {
        prevTime = performance.now();
        lastScroll = window.scrollY;
        frame = requestAnimationFrame(tick);
      }
    });
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative overflow-hidden border-b-2 border-ink bg-bg py-16 sm:py-24">
      <h2 className="sr-only">What a roast sounds like</h2>
      <div className="relative z-10 -mx-4 -rotate-2 border-y-2 border-ink bg-brand py-4 text-paper sm:py-5 [&_.hand]:text-ink">
        <Track items={RED_TAPE} trackRef={redRef} />
      </div>
      <div className="relative -mx-4 -mt-6 rotate-[1.5deg] border-y-2 border-ink bg-ink py-4 text-paper sm:-mt-8 sm:py-5 [&_.hand]:text-brand">
        <Track items={INK_TAPE} trackRef={inkRef} />
      </div>
    </div>
  );
}
