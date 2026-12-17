"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { prefersReducedMotion } from "@/lib/use-scroll-progress";

let instance: Lenis | null = null;

/** Faol Lenis, yoki null (o'chiq: reduced-motion yoki hali yuklanmagan). Dasturiy scroll shu orqali ketadi. */
export function getLenis() {
  return instance;
}

/** Dasturiy scroll: Lenis yoqilgan bo'lsa u orqali (aks holda native scrollTo inersiya bilan to'qnashadi). */
export function scrollToY(top: number, smooth: boolean) {
  if (instance) instance.scrollTo(top, { immediate: !smooth });
  else window.scrollTo({ top, behavior: smooth ? "smooth" : "instant" });
}

/** Sichqoncha g'ildiragi uchun inersiyali scroll. Touch native qoladi (syncTouch: false). */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ autoRaf: true, stopInertiaOnNavigate: true });
    instance = lenis;
    return () => {
      lenis.destroy();
      if (instance === lenis) instance = null;
    };
  }, []);
  return null;
}
