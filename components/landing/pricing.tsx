import Link from "next/link";
import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const FREE = ["Score out of 10", "Savage summary", "3 roasted problems"];
const PAID = [
  "Everything in Free",
  "Rewritten hero: headline, subheadline, CTA",
  "3 ready-to-use value propositions",
  "7 fixes with the exact copy to paste",
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 space-y-3 text-fg2">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <Check className="mt-1 size-4 shrink-0 text-brand-light" strokeWidth={2.5} aria-hidden />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-16 bg-bg text-fg">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <h2 className="text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">Pay only to fix it</h2>
        <p className="mt-3 text-fg2">One payment per roast. No subscription.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <div className="self-start rounded-2xl border border-line bg-card2 p-8 md:col-span-5">
            <h3 className="text-lg font-semibold">The roast</h3>
            <p className="mt-2 text-6xl font-semibold tracking-tight">Free</p>
            <List items={FREE} />
          </div>
          <div className="rounded-2xl border border-brand/60 bg-gradient-to-br from-brand/10 to-card2 p-8 shadow-[0_0_60px_-24px_rgb(139_92_246/0.7)] md:col-span-7">
            <h3 className="text-lg font-semibold">The fix blueprint</h3>
            <p className="mt-2 text-6xl font-semibold tracking-tight">
              $5 <span className="text-xl font-normal text-fg2">per roast</span>
            </p>
            <List items={PAID} />
            <div aria-hidden className="mt-8 select-none rounded-xl border border-line bg-bg/60 p-4">
              <p className="text-xs text-fg3">Rewritten hero · locked until unlocked</p>
              <p className="mt-2 text-xl font-semibold blur-sm">Ship the pitch your visitors can repeat</p>
              <p className="mt-1 text-sm text-fg2 blur-sm">One sentence on who it is for and what changes for them.</p>
            </div>
          </div>
        </div>
        <Link href="/roast" className={buttonVariants({ size: "lg" }) + " btn-glow mt-12 h-14 rounded-xl px-8 text-lg font-semibold"}>
          Start with the free roast
        </Link>
      </div>
    </section>
  );
}
