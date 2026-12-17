import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { paymentsEnabled } from "@/lib/polar-config";

/** Bosh sahifadagi narx haqida qisqa qism. Kartalar va tafsilot faqat /pricing sahifasida (takrorlanmaydi). */
export function Pricing() {
  const enabled = paymentsEnabled();
  const rows = [
    { name: "Free", price: "$0", text: "The score, a short verdict and the three biggest problems." },
    {
      name: "Full fix",
      price: "$5",
      note: enabled ? "one time, per roast" : "one time, per roast. Coming soon",
      text: "A rewritten hero, three value propositions and seven fixes with the exact copy.",
    },
  ];
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="mx-auto w-full max-w-[80rem] px-5 py-16 sm:px-6 md:py-24 lg:px-10"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-12">
        <Reveal>
          <p className="text-sm font-medium text-fg2">Pricing</p>
          <h2 id="pricing-title" className="headline mt-3 text-3xl md:text-4xl lg:text-5xl">
            Free to start.
          </h2>
          <p className="mt-4 max-w-md text-lg leading-7 text-fg2">
            {enabled
              ? "The roast costs nothing. The full fix is $5, once per roast."
              : "The roast costs nothing. The full fix is on its way."}
          </p>
          <Link href="/pricing" className="link-more mt-4 text-base">
            Pricing details
            <ChevronRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
        <Reveal delay={120}>
          <dl className="divide-y divide-line border-y border-line">
            {rows.map((r) => (
              <div key={r.name} className="grid gap-x-5 gap-y-2 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] lg:py-6">
                <dt>
                  <span className="block text-2xl font-semibold tracking-[-0.025em]">{r.name}</span>
                  <span className="mt-1 block text-fg2">
                    <span className="headline text-3xl text-fg tabular-nums">{r.price}</span>
                    {r.note && <span className="mt-1 block text-sm leading-5">{r.note}</span>}
                  </span>
                </dt>
                <dd className="text-base leading-7 text-fg2 sm:pt-1">{r.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
