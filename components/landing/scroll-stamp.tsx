"use client";

import { useEffect, useId, useRef } from "react";

/**
 * Doira bo'ylab yozilgan muhr: sahifa scroll qilinganda aylanadi.
 * Harakat kamaytirilgan bo'lsa joyida turadi.
 */
export function ScrollStamp({
  text = "Brutally honest · No mercy · AI roast · ",
  className = "",
  children,
}: {
  text?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const ringRef = useRef<SVGGElement>(null);
  const pathId = useId();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    function update() {
      frame = 0;
      ringRef.current?.setAttribute("transform", `rotate(${(window.scrollY * 0.18) % 360} 100 100)`);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div aria-hidden className={`select-none ${className}`}>
      <svg viewBox="0 0 200 200" className="size-full">
        <defs>
          <path id={pathId} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="var(--color-brand)" />
        <circle cx="100" cy="100" r="88" fill="none" stroke="var(--color-paper)" strokeWidth="1.5" strokeDasharray="3 4" />
        <g ref={ringRef}>
          <text
            fill="var(--color-paper)"
            fontSize="15"
            fontWeight="800"
            letterSpacing="1"
            style={{ fontFamily: "var(--font-archivo)", textTransform: "uppercase", fontVariationSettings: '"wdth" 112' }}
          >
            <textPath href={`#${pathId}`} textLength="462" lengthAdjust="spacing">
              {text}
            </textPath>
          </text>
        </g>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}
