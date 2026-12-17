"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { PaidSolution } from "@/lib/types";

// Ikkinchi darajali harakat: oq kapsula, ingichka chegara (report-actions.tsx bilan bir xil).
const copyClass =
  "inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-fg2 bg-bg px-4 text-[0.9375rem] font-medium text-fg transition-colors hover:bg-bg2";

/** Ochilgan to'liq tuzatish. Boshlang'ich tuzilma: Bilolxonning unlocked-blueprint.tsx (6e8a0e2). */
export function UnlockedFix({ solution }: { solution: PaidSolution }) {
  const [note, setNote] = useState("");
  const hero = solution.rewritten_hero;

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setNote("Copied");
    } catch {
      setNote("Select the text and copy it.");
    }
  }

  return (
    <div className="mt-4 grid min-w-0 grid-cols-1 gap-3">
      <section aria-labelledby="hero-title" className="min-w-0 rounded-[1rem] bg-bg2 p-4 lg:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 id="hero-title" className="text-base font-semibold text-fg">
            Rewritten hero
          </h3>
          <button
            type="button"
            className={copyClass}
            onClick={() => copy([hero.headline, hero.subheadline, hero.cta_button].join("\n"))}
          >
            <Copy aria-hidden="true" className="size-4" /> Copy hero
          </button>
        </div>
        <p className="mt-3 text-xl leading-snug font-semibold tracking-[-0.02em] wrap-anywhere">{hero.headline}</p>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg2 wrap-anywhere">{hero.subheadline}</p>
        <p className="mt-4 flex flex-wrap items-center gap-2 text-[0.9375rem]">
          <span className="text-fg2">Button</span>
          <span className="rounded-full border border-line px-3 py-1 font-medium wrap-anywhere">{hero.cta_button}</span>
        </p>
      </section>

      <section aria-labelledby="props-title" className="min-w-0 rounded-[1rem] bg-bg2 p-4 lg:p-5">
        <h3 id="props-title" className="text-base font-semibold text-fg">
          3 value props
        </h3>
        <ul className="mt-3 grid gap-3 lg:grid-cols-3">
          {solution.value_props.map((value, index) => (
            <li key={index} className="rounded-[0.75rem] bg-bg3 p-4 text-[0.9375rem] leading-relaxed wrap-anywhere">
              {value}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="fixes-title" className="min-w-0 rounded-[1rem] bg-bg2 p-4 lg:p-5">
        <h3 id="fixes-title" className="text-base font-semibold text-fg">
          7 fixes
        </h3>
        <ol className="mt-1 divide-y divide-line">
          {solution.actionable_fixes.map((fix, index) => (
            <li key={index} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3 py-4 last:pb-0">
              <div className="min-w-0 flex-1 basis-64 wrap-anywhere">
                <h4 className="font-semibold">{fix.area}</h4>
                <p className="mt-1 text-base leading-7 text-fg2">{fix.problem}</p>
                <p className="mt-2 text-base leading-7">{fix.exact_fix}</p>
              </div>
              <button type="button" className={`${copyClass} w-full sm:w-auto`} onClick={() => copy(fix.exact_fix)}>
                <Copy aria-hidden="true" className="size-4" /> Copy
                <span className="sr-only"> fix for {fix.area}</span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      <p role="status" className="flex items-center gap-1.5 text-[0.9375rem] text-fg2 empty:hidden">
        {note === "Copied" && <Check aria-hidden="true" className="size-4" />}
        {note}
      </p>
    </div>
  );
}
