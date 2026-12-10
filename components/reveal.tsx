"use client";

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Scroll bilan yumshoq paydo bo'lish. Standart holat: ko'rinadi (JS yo'q, reduced motion, ekranda bor element).
 * Faqat ekrandan pastda turgan elementga data-reveal="hidden" qo'yiladi (paint'dan oldin), ko'ringanda "shown".
 * Faqat opacity va transform: joy o'zgarmaydi, layout shift yo'q. Holat DOM atributida, React qayta render qilinmaydi.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  /** ms: bir qatordagi elementlarni ketma-ket chiqarish uchun. */
  delay?: number;
  as?: "div" | "section" | "li" | "p" | "ul" | "ol";
}) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.9 || !("IntersectionObserver" in window)) return;
    el.dataset.reveal = "hidden";
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.reveal = "shown";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Component = Tag as "div";
  return (
    <Component
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      style={delay ? ({ "--d": `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Component>
  );
}
