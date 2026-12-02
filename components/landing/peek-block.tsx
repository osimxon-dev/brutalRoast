"use client";

import { useRef } from "react";

/** Blurred "locked" sample that sharpens in a circle under the pointer. Decorative sample copy only. */
export function PeekBlock() {
  const ref = useRef<HTMLDivElement>(null);

  function move(e: React.PointerEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  function leave() {
    ref.current?.style.setProperty("--mx", "-300px");
  }

  const copy = (
    <>
      <p className="text-xs text-fg3">Rewritten hero · sample</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">Ship the pitch your visitors can repeat</p>
      <p className="mt-1 text-sm text-fg2">One sentence on who it is for and what changes for them.</p>
    </>
  );

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      aria-hidden
      className="relative mt-8 cursor-crosshair overflow-hidden rounded-xl border border-line bg-bg/60 p-4 select-none"
    >
      <div className="blur-md">{copy}</div>
      <div className="absolute inset-0 p-4 [mask-image:radial-gradient(90px_circle_at_var(--mx,-300px)_var(--my,-300px),black,transparent)]">
        {copy}
      </div>
      <p className="mt-3 text-xs text-brand-light">Move your cursor to peek</p>
    </div>
  );
}
