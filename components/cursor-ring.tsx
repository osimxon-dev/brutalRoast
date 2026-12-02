"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, summary, input, [role=button]";

/** A soft ring that trails the pointer and swells over interactive elements. Native cursor stays. */
export function CursorRing() {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = outer.current;
    const ring = inner.current;
    if (!fine || reduce || !el || !ring) return;

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    let seen = false;

    function tick() {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el!.style.transform = `translate3d(${x}px,${y}px,0)`;
      raf = requestAnimationFrame(tick);
    }

    function move(e: PointerEvent) {
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) {
        seen = true;
        x = tx;
        y = ty;
        el!.style.opacity = "1";
        raf = requestAnimationFrame(tick);
      }
      const hot = (e.target as Element | null)?.closest(INTERACTIVE);
      ring!.dataset.hot = hot ? "1" : "0";
    }
    const leave = () => {
      el.style.opacity = "0";
    };
    const enter = () => {
      if (seen) el.style.opacity = "1";
    };

    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
    };
  }, []);

  return (
    <div
      ref={outer}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[100] opacity-0 transition-opacity duration-300"
    >
      <div
        ref={inner}
        data-hot="0"
        className="-mt-4 -ml-4 size-8 rounded-full border border-brand-light/70 transition-[transform,background-color] duration-200 data-[hot=1]:scale-[1.8] data-[hot=1]:bg-brand/20"
      />
    </div>
  );
}
