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
      <p className="font-mono text-xs text-fg3">Rewritten hero · sample</p>
      <p className="display-tight mt-2 text-2xl">Ship the pitch your visitors can repeat</p>
      <p className="mt-1 text-sm text-fg2">One sentence on who it is for and what changes for them.</p>
    </>
  );

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      aria-hidden
      className="relative mt-6 cursor-crosshair overflow-hidden border-2 border-dashed border-ink bg-bg p-4 select-none"
    >
      <div className="blur-md">{copy}</div>
      <div className="absolute inset-0 p-4 [clip-path:circle(80px_at_var(--mx,-300px)_var(--my,-300px))] bg-bg">
        {copy}
      </div>
      <p className="hand mt-3 text-xl">← move your cursor to peek</p>
    </div>
  );
}
