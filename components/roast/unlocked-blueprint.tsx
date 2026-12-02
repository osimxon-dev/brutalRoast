"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { PaidSolution } from "@/lib/types";

const trustChecklist = [
  "Place a verifiable customer result near your main call to action.",
  "Add names and roles to testimonials with the customer's permission.",
  "Back up numbers, guarantees, and claims with sources visitors can check.",
];

export function UnlockedBlueprint({
  solution,
  justUnlocked,
}: {
  solution: PaidSolution;
  justUnlocked: boolean;
}) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");
  const hero = solution.rewritten_hero;
  const heroCopy = [hero.headline, hero.subheadline, hero.cta_button].join("\n");

  async function copyHero() {
    try {
      await navigator.clipboard.writeText(heroCopy);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("manual");
    }
  }

  return (
    <section aria-labelledby="blueprint-title" className="mt-12">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <h2 id="blueprint-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
          Full Fix Blueprint
        </h2>
        <p role={justUnlocked ? "status" : undefined} className="flex items-center gap-1.5 text-sm font-semibold text-emerald-300">
          <Check aria-hidden="true" className="size-4" /> Unlocked
        </p>
      </div>

      <div className="grid gap-4">
        <section className="rounded-xl border border-brand/30 bg-linear-to-br from-brand/10 to-surface p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-brand">Rewritten hero</h3>
            <button
              type="button"
              aria-label="Copy rewritten hero"
              onClick={copyHero}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-background px-3 text-sm font-semibold hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <Copy aria-hidden="true" className="size-4" /> Copy
            </button>
          </div>
          <p className="mt-3 text-2xl font-bold tracking-tight wrap-anywhere">{hero.headline}</p>
          <p className="mt-2 text-muted-foreground wrap-anywhere">{hero.subheadline}</p>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted-foreground">Suggested CTA</span>
            <span className="rounded-lg bg-brand px-3 py-1.5 font-semibold text-background wrap-anywhere">
              {hero.cta_button}
            </span>
          </p>
          <p role="status" className="mt-2 text-sm text-muted-foreground empty:hidden">
            {copyStatus === "copied" && "Hero copy copied."}
            {copyStatus === "manual" && "Select the hero copy below to copy it."}
          </p>
          {copyStatus === "manual" && (
            <textarea
              aria-label="Rewritten hero copy"
              className="mt-2 w-full rounded-lg border border-border bg-background p-3"
              rows={4}
              value={heroCopy}
              readOnly
              onFocus={(event) => event.currentTarget.select()}
            />
          )}
        </section>

        <section className="rounded-xl border border-border bg-surface p-5 sm:p-6">
          <h3 className="text-lg font-bold">Value propositions</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {solution.value_props.map((value, index) => (
              <li key={index} className="rounded-lg border border-border bg-background p-4 text-sm wrap-anywhere">
                {value}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-surface p-5 sm:p-6">
          <h3 className="text-lg font-bold">7 exact fixes</h3>
          <ol className="mt-2 list-decimal divide-y divide-border pl-6 marker:font-semibold marker:text-brand">
            {solution.actionable_fixes.map((fix, index) => (
              <li key={index} className="py-4 pl-1 wrap-anywhere last:pb-0">
                <h4 className="font-semibold">{fix.area}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{fix.problem}</p>
                <p className="mt-1 text-sm">{fix.exact_fix}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-xl border border-border bg-surface p-5 sm:p-6">
          <h3 className="text-lg font-bold">Trust &amp; social proof checklist</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {trustChecklist.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" /> {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
