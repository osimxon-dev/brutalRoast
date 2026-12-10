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
      className="mx-auto w-full max-w-[80rem] px-5 py-24 sm:px-6 lg:px-10 md:py-36"
    >
      <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16 lg:gap-24">
        <Reveal>
          <p className="text-[1.0625rem] font-medium text-fg2">Pricing</p>
          <h2 id="pricing-title" className="headline mt-3 text-[clamp(2.5rem,5.6vw,4.75rem)]">
            Free to start.
          </h2>
          <p className="mt-5 max-w-md text-[1.1875rem] text-fg2">
            {enabled
              ? "The roast costs nothing. The full fix is $5, once per roast."
              : "The roast costs nothing. The full fix is on its way."}
          </p>
          <Link href="/pricing" className="link-more mt-4 text-[1.0625rem]">
            Pricing details
            <ChevronRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
        <Reveal delay={120}>
          <dl className="divide-y divide-line border-y border-line">
            {rows.map((r) => (
              <div key={r.name} className="grid gap-x-8 gap-y-1 py-7 sm:grid-cols-[8rem_1fr] md:py-9">
                <dt>
                  <span className="block text-2xl font-semibold tracking-[-0.025em]">{r.name}</span>
                  <span className="mt-1 block text-fg2">
                    <span className="headline text-3xl text-fg">{r.price}</span>
                    {r.note && <span className="ml-2 text-[0.9375rem]">{r.note}</span>}
                  </span>
                </dt>
                <dd className="text-[1.0625rem] text-fg2 sm:pt-1">{r.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
