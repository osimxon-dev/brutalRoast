import Link from "next/link";
import { Check } from "lucide-react";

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
          <Check className="mt-1 size-4 shrink-0 text-fg" strokeWidth={2.5} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** To'lov ishlamaguncha $5 kartasi "Coming soon" va tugma o'chirilgan (spec D4). */
export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="mx-auto w-full max-w-[64rem] px-5 py-28 sm:px-6 md:py-40"
    >
      <h2 id="pricing-title" className="headline text-[clamp(2.25rem,5vw,3.75rem)]">
        Free to start.
      </h2>
      <p className="mt-4 max-w-xl text-[1.1875rem] text-fg2">The roast costs nothing. The full fix is on its way.</p>

      <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2">
        <article aria-labelledby="plan-free" className="card flex flex-col p-8 md:p-10">
          <h3 id="plan-free" className="text-2xl tracking-[-0.025em]">
            Free
          </h3>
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
            <h3 id="plan-full" className="text-2xl tracking-[-0.025em]">
              Full fix
            </h3>
            <span className="rounded-full border border-line px-3 py-1 text-[0.8125rem] font-medium text-fg2">
              Coming soon
            </span>
          </div>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="headline text-5xl">$5</span>
            <span className="text-fg2">per roast, one-time</span>
          </p>
          <List items={FULL} />
          <div className="mt-auto pt-10">
            <button type="button" disabled className="btn-primary">
              Coming soon
            </button>
            <p className="mt-3 text-sm text-fg2">Payments are not live yet.</p>
          </div>
        </article>
      </div>
    </section>
  );
}
