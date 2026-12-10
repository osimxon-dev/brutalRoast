import Link from "next/link";
import { Check } from "lucide-react";
import { paymentsEnabled } from "@/lib/polar-config";

const FREE = ["A score out of 10", "A short verdict", "The three biggest problems"];
const FULL = [
  "Everything in Free",
  "A rewritten hero: headline, subheadline, button",
  "Three value propositions",
  "Seven fixes with the exact copy",
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <Check className="mt-1 size-4 shrink-0 text-fg" strokeWidth={2.5} aria-hidden />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Ikki tarif kartasi. Bosh sahifada sarlavha h3 (bo'lim h2 ostida), /pricing'da h2 (sahifa h1 ostida).
 * To'lov ishlamaguncha $5 kartasi "Coming soon" (spec D4). Sahifa statik: kalitlar build vaqtida o'qiladi.
 */
export function PricingPlans({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const enabled = paymentsEnabled();
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <article aria-labelledby="plan-free" className="card flex scroll-mt-24 flex-col p-8 md:p-10">
        <H id="plan-free" className="text-2xl font-semibold tracking-[-0.025em]">
          Free
        </H>
        <p className="headline mt-6 text-5xl">$0</p>
        <List items={FREE} />
        <div className="mt-auto pt-10">
          <Link href="/roast" className="btn-primary">
            Roast my page
          </Link>
          <p className="mt-3 text-sm text-fg2">Free account required.</p>
        </div>
      </article>

      <article aria-labelledby="plan-full" className="card flex flex-col p-8 md:p-10">
        <div className="flex items-center justify-between gap-4">
          <H id="plan-full" className="text-2xl font-semibold tracking-[-0.025em]">
            Full fix
          </H>
          {!enabled && (
            <span className="rounded-full border border-line px-3 py-1 text-[0.8125rem] font-medium text-fg2">
              Coming soon
            </span>
          )}
        </div>
        <p className="mt-6 flex items-baseline gap-2">
          <span className="headline text-5xl">$5</span>
          <span className="text-fg2">per roast, one-time</span>
        </p>
        <List items={FULL} />
        <p className="mt-auto pt-10 text-sm text-fg2">
          {enabled
            ? "Unlock it from the report of any roast you run. Full refund within 14 days."
            : "Payments are not live yet. The free roast works today."}
        </p>
      </article>
    </div>
  );
}
