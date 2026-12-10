import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PricingPlans } from "@/components/pricing-plans";
import { FaqList } from "@/components/faq-list";
import { FAQ_GROUPS } from "@/lib/faq";
import { paymentsEnabled } from "@/lib/polar-config";

export const metadata: Metadata = {
  title: "Pricing — BrutalRoast",
  description: "The roast is free with an account. The full fix is a one-time $5 per roast.",
};

export default function PricingPage() {
  const payments = FAQ_GROUPS.find((g) => g.id === "payments")!;
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-[80rem] px-5 py-16 sm:px-6 lg:px-10 md:py-24">
          <h1 className="headline text-[clamp(2.75rem,6vw,4.5rem)]">Pricing.</h1>
          <p className="mt-5 max-w-2xl text-[1.1875rem] text-fg2">
            {paymentsEnabled()
              ? "The roast costs nothing. The full fix is a one-time $5 per roast."
              : "The roast costs nothing. The full fix is on its way, and it will be a one-time $5 per roast."}
          </p>

          <div className="mt-14 md:mt-20">
            <PricingPlans headingLevel={2} />
          </div>

          <section aria-labelledby="pricing-faq-title" className="mt-28 md:mt-36">
            <h2 id="pricing-faq-title" className="headline text-[clamp(2rem,4.5vw,3.25rem)]">
              Questions about pricing.
            </h2>
            <div className="mt-10">
              <FaqList items={payments.items} />
            </div>
            <Link href="/faq" className="link-more mt-6 text-[1.0625rem]">
              All questions
              <ChevronRight className="size-4" aria-hidden />
            </Link>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
