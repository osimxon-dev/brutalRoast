import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PricingPlans } from "@/components/pricing-plans";
import { paymentsEnabled } from "@/lib/polar-config";

/** Bosh sahifadagi narx bo'limi. Kartalar /pricing bilan umumiy. */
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
      <p className="mt-4 max-w-xl text-[1.1875rem] text-fg2">
        {paymentsEnabled()
          ? "The roast costs nothing. The full fix is $5, once per roast."
          : "The roast costs nothing. The full fix is on its way."}
      </p>

      <div className="mt-14 md:mt-20">
        <PricingPlans />
      </div>
      <Link href="/pricing" className="link-more mt-6 text-[1.0625rem]">
        Pricing details
        <ChevronRight className="size-4" aria-hidden />
      </Link>
    </section>
  );
}
