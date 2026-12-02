"use client";

import { useEffect, useRef, useState } from "react";

type Line = { kind: "cmd" | "info" | "bad" | "score"; text: string };

const SCRIPT: Line[] = [
  { kind: "cmd", text: "roast acmeflow.example" },
  { kind: "info", text: "reading screenshot and copy…" },
  { kind: "bad", text: "headline says nothing" },
  { kind: "bad", text: "three CTAs fighting each other" },
  { kind: "bad", text: "no proof above the fold" },
  { kind: "score", text: "3.2 / 10  Generic and forgettable" },
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function LineView({ line, caret }: { line: Line; caret: boolean }) {
  const cursor = caret ? <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-brand-light" /> : null;
  switch (line.kind) {
    case "cmd":
      return (
        <p className="text-fg">
          <span className="text-brand-light">$ </span>
          {line.text}
          {cursor}
        </p>
      );
    case "info":
      return (
        <p className="text-fg3">
          {line.text}
          {cursor}
        </p>
      );
    case "bad":
      return (
        <p className="text-fg2">
          <span className="text-danger">✕ </span>
          {line.text}
          {cursor}
        </p>
      );
    case "score":
      return (
        <p className="mt-3 text-lg font-semibold text-brand-light">
          {line.text}
          {cursor}
        </p>
      );
  }
}

/** Decorative, self-playing terminal that shows what a roast feels like. */
export function TerminalDemo() {
  const [lines, setLines] = useState<Line[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const visible = useRef(true);

  useEffect(() => {
    let cancelled = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
    });
    if (rootRef.current) io.observe(rootRef.current);

    async function run() {
      if (reduce) {
        setLines(SCRIPT);
        return;
      }
      while (!cancelled) {
        while (!visible.current && !cancelled) await sleep(300);
        setLines([]);
        await sleep(500);
        for (let i = 0; i < SCRIPT.length && !cancelled; i++) {
          const line = SCRIPT[i];
          if (line.kind === "cmd") {
            for (let c = 1; c <= line.text.length && !cancelled; c++) {
              setLines((prev) => [...prev.slice(0, i), { ...line, text: line.text.slice(0, c) }]);
              await sleep(55);
            }
          } else {
            await sleep(line.kind === "score" ? 700 : 480);
            setLines((prev) => [...prev.slice(0, i), line]);
          }
        }
        await sleep(4200);
      }
    }
    void run();

    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-brand/20 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-line bg-card2 shadow-[0_30px_80px_-30px_rgb(139_92_246/0.55)]">
        <div className="flex items-center gap-2 border-b border-line bg-bg2 px-4 py-3">
          <span className="size-2.5 rounded-full bg-fg3/40" />
          <span className="size-2.5 rounded-full bg-fg3/40" />
          <span className="size-2.5 rounded-full bg-fg3/40" />
          <span className="ml-3 text-xs text-fg3">brutalroast</span>
        </div>
        <div className="h-[17rem] space-y-2 p-5 font-mono text-sm sm:h-[19rem] sm:p-6 sm:text-base">
          {lines.map((l, i) => (
            <LineView key={i} line={l} caret={i === lines.length - 1} />
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-line bg-bg2 px-5 py-3 text-xs text-fg3">
          <span>Sample output</span>
          <span className="rounded-full border border-brand/40 px-2 py-0.5 text-brand-light">your page is next</span>
        </div>
      </div>
    </div>
  );
}
