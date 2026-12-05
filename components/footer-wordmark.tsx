"use client";

import { useEffect, useRef } from "react";

const WORD = "BRUTALROAST";
const REST = `"wdth" 100, "wght" 800`;
const RADIUS = 320;

/**
 * Footer'dagi ulkan so'z. Sichqoncha yaqinidagi harflar kengayib qalinlashadi va qizarib ketadi,
 * uzoqdagilari torayib ingichkalashadi. Har harf o'z katagida: so'z eni o'zgarmaydi.
 */
export function FooterWordmark() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host: HTMLElement = root.closest("footer") ?? root;
    const letters = Array.from(root.querySelectorAll<HTMLSpanElement>("[data-letter]"));
    let frame = 0;
    let px = 0;
    let py = 0;

    function paint() {
      frame = 0;
      for (const el of letters) {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), (py - (r.top + r.height / 2)) * 0.6);
        const t = Math.max(0, 1 - d / RADIUS);
        el.style.fontVariationSettings = `"wdth" ${62 + t * 63}, "wght" ${200 + t * 700}`;
        el.style.color = t > 0.55 ? "var(--color-brand)" : "";
      }
    }
    function onMove(e: PointerEvent) {
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function onLeave() {
      cancelAnimationFrame(frame);
      frame = 0;
      for (const el of letters) {
        el.style.fontVariationSettings = REST;
        el.style.color = "";
      }
    }

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="flex w-full select-none">
      {WORD.split("").map((c, i) => (
        <span
          key={i}
          data-letter
          className="flex-1 text-center text-[10.4vw] leading-[0.82] text-paper uppercase transition-[font-variation-settings,color] duration-300 ease-out 2xl:text-[9.4rem]"
          style={{ fontVariationSettings: REST }}
        >
          {c}
        </span>
      ))}
    </div>
  );
}
