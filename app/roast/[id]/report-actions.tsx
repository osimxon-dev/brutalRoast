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
      <span aria-hidden="true" className="whitespace-nowrap text-6xl font-extrabold tracking-tighter text-brand tabular-nums sm:text-7xl">
        {displayed.toFixed(1)}
        <span className="ml-2 text-lg font-semibold tracking-normal text-muted-foreground">/ 10</span>
      </span>
    </>
  );
}

const actionClass = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-surface px-3 text-sm font-semibold text-foreground hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand";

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
    <div>
      <div role="group" aria-label="Share this report" className="flex flex-wrap gap-2">
        <a href={x.href} target="_blank" rel="noopener noreferrer" className={actionClass}>
          Share on X <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
        <a href={linkedIn.href} target="_blank" rel="noopener noreferrer" className={actionClass}>
          LinkedIn <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
        <button type="button" onClick={copyLink} className={actionClass}>
          <Link2 aria-hidden="true" className="size-4" /> Copy link
        </button>
      </div>
      <p role="status" className="mt-2 text-sm text-muted-foreground empty:hidden">
        {copyState === "copied" && "Report link copied."}
        {copyState === "manual" && "Select the link below to copy it."}
      </p>
      {copyState === "manual" && (
        <input
          aria-label="Report link"
          className="mt-2 min-h-11 w-full rounded-lg border border-border bg-surface px-3"
          value={url}
          readOnly
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
    </div>
  );
}
