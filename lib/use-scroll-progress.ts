"use client";

import { useEffect, useEffectEvent, type RefObject } from "react";

/**
 * Element scroll bo'yicha qancha o'tganini 0..1 oralig'ida beradi.
 * - "pin": baland bo'lim ichida sticky sahna uchun (0 = bo'lim tepasi ekran tepasida, 1 = oxiri).
 * - "pass": element ekranga kirgandan chiqqunigacha.
 * Har scroll'da bir marta rAF bilan o'lchaydi; React qayta render qilinmaydi.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (p: number) => void,
  mode: "pin" | "pass" = "pin",
) {
  const report = useEffectEvent(onProgress);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let last = -1;

    function measure() {
      frame = 0;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = mode === "pin" ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (vh + r.height);
      const p = Math.min(1, Math.max(0, raw));
      if (Math.abs(p - last) > 0.0005) {
        last = p;
        report(p);
      }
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
  }, [ref, mode]);
}

/** Foydalanuvchi harakatni kamaytirishni so'raganmi (JS effektlar uchun). */
export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
