"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "!<>-_/[]{}=+*^?#%&";

/** Text that scrambles into itself when the pointer enters. Screen readers get the plain text. */
export function ScrambleText({ text, className }: { text: string; className?: string }) {
  const [out, setOut] = useState(text);
  const [active, setActive] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    [],
  );

  function run() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (timer.current) clearInterval(timer.current);
    let step = 0;
    setActive(true);
    timer.current = setInterval(() => {
      step += 1;
      const resolved = step / 2;
      setOut(
        text
          .split("")
          .map((c, i) => (c === " " || i < resolved ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (resolved >= text.length) {
        if (timer.current) clearInterval(timer.current);
        setOut(text);
        setActive(false);
      }
    }, 32);
  }

  return (
    <span
      onPointerEnter={run}
      className={`inline-block cursor-default whitespace-nowrap transition-colors ${active ? "text-brand-light" : ""} ${className ?? ""}`}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>{out}</span>
    </span>
  );
}

/** Caption where each word lights up on hover. */
export function HoverWords({ text, className }: { text: string; className?: string }) {
  return (
    <p className={className}>
      {text.split(" ").map((w, i) => (
        <span
          key={i}
          className="mr-[0.25em] inline-block rounded-sm px-0.5 transition-colors duration-150 hover:bg-brand/20 hover:text-fg"
        >
          {w}
        </span>
      ))}
    </p>
  );
}
