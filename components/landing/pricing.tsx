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
    <ul className="mt-6 space-y-3 text-sm">
      {items.map((t) => (
        <li key={t} className="flex gap-2">
          <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto w-full max-w-4xl scroll-mt-20 px-4 py-20">
      <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">Simple pricing</h2>
      <p className="mt-2 text-center text-muted-foreground">Pay once per roast. No subscription.</p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-6">
          <h3 className="font-semibold">Roast</h3>
          <p className="mt-2 text-4xl font-bold">Free</p>
          <List items={FREE} />
        </div>
        <div className="rounded-xl border border-brand bg-surface p-6">
          <h3 className="font-semibold">Fix Blueprint</h3>
          <p className="mt-2 text-4xl font-bold">
            $5 <span className="text-base font-normal text-muted-foreground">per roast</span>
          </p>
          <List items={PAID} />
        </div>
      </div>
      <div className="mt-8 flex justify-center">
        <Link href="/roast" className={buttonVariants({ size: "lg" }) + " h-12 px-7 text-base font-semibold"}>
          Start with a free roast
        </Link>
      </div>
    </section>
  );
}
