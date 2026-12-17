"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Link2 } from "lucide-react";

export function ReportScore({ value }: { value: number }) {
  const [displayed, setDisplayed] = useState(value);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let firstFrame: number | undefined;
    let frame: number;

    function tick(now: number) {
      firstFrame ??= now;
      const progress = Math.min(1, (now - firstFrame) / 750);
      setDisplayed(motion.matches ? value : value * (1 - (1 - progress) ** 3));
      if (!motion.matches && progress < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <>
      <span className="sr-only">{value.toFixed(1)} out of 10</span>
      <span
        aria-hidden="true"
        className="headline block text-7xl md:text-8xl lg:text-9xl leading-none whitespace-nowrap text-accent tabular-nums"
      >
        {displayed.toFixed(1)}
        <span className="ml-[0.12em] text-[0.28em] tracking-[-0.01em] text-fg2">/10</span>
      </span>
    </>
  );
}

// Ikkinchi darajali harakatlar: oq kapsula, ingichka chegara. Asosiy qora tugma sahifada bitta.
const actionClass =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-fg2 bg-bg px-4 text-base font-medium text-fg transition-colors hover:bg-bg2";

export function ReportShare({ url }: { url: string }) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");
  const x = new URL("https://twitter.com/intent/tweet");
  x.searchParams.set("text", "My landing page got roasted. See how it scored.");
  x.searchParams.set("url", url);
  const linkedIn = new URL("https://www.linkedin.com/sharing/share-offsite/");
  linkedIn.searchParams.set("url", url);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopyState("copied");
    } catch {
      setCopyState("manual");
    }
  }

  return (
    <div className="w-full max-w-2xl">
      <div role="group" aria-label="Share this report" className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:justify-center">
        <a href={x.href} target="_blank" rel="noopener noreferrer" className={actionClass}>
          Share on X <ArrowUpRight aria-hidden="true" className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <a href={linkedIn.href} target="_blank" rel="noopener noreferrer" className={actionClass}>
          Share on LinkedIn <ArrowUpRight aria-hidden="true" className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <button type="button" onClick={copyLink} className={actionClass}>
          <Link2 aria-hidden="true" className="size-4" /> Copy link
        </button>
      </div>
      <p role="status" className="mt-2 text-sm text-fg2 empty:hidden">
        {copyState === "copied" && "Report link copied."}
        {copyState === "manual" && "Select the link below to copy it."}
      </p>
      {copyState === "manual" && (
        <input
          aria-label="Report link"
          className="mt-2 min-h-11 w-full rounded-xl border border-fg2 bg-bg px-4 text-base text-fg"
          value={url}
          readOnly
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
    </div>
  );
}
