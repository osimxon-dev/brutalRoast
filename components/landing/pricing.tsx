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

function List({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="mt-8 space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <Check className={`mt-1 size-4 shrink-0 ${dark ? "text-brand" : "text-ink"}`} strokeWidth={3} aria-hidden />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-16 bg-paper text-ink">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">Pay only to fix it</h2>
        <p className="mt-3 text-ink/70">One payment per roast. No subscription.</p>
        <div className="mt-12 grid gap-8 md:grid-cols-12">
          <div className="self-start border-2 border-ink bg-paper p-8 md:col-span-5">
            <h3 className="font-display text-xl font-bold">The roast</h3>
            <p className="mt-2 font-display text-6xl font-extrabold">Free</p>
            <List items={FREE} />
          </div>
          <div className="border-2 border-ink bg-ink p-8 text-paper shadow-[10px_10px_0_0_#09090b] md:col-span-7">
            <h3 className="font-display text-xl font-bold">The fix blueprint</h3>
            <p className="mt-2 font-display text-6xl font-extrabold">
              $5 <span className="text-xl font-medium text-paper/60">per roast</span>
            </p>
            <List items={PAID} dark />
            <div aria-hidden className="mt-8 select-none border-2 border-paper/20 p-4">
              <p className="font-mono text-xs text-paper/50">Rewritten hero · locked until unlocked</p>
              <p className="mt-2 font-display text-xl font-bold blur-sm">Ship the pitch your visitors can repeat</p>
              <p className="mt-1 text-sm text-paper/70 blur-sm">One sentence on who it is for and what changes for them.</p>
            </div>
          </div>
        </div>
        <Link
          href="/roast"
          className={
            buttonVariants({ size: "lg" }) +
            " mt-12 h-14 border-2 border-ink px-8 text-lg font-bold shadow-[5px_5px_0_0_#09090b]"
          }
        >
          Start with the free roast
        </Link>
      </div>
    </section>
  );
}
