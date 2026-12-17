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
        <div className="mx-auto w-full max-w-[80rem] px-5 py-12 sm:px-6 md:py-16 lg:px-10">
          <h1 className="headline text-4xl md:text-5xl lg:text-6xl">Pricing.</h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-fg2">
            {paymentsEnabled()
              ? "The roast costs nothing. The full fix is a one-time $5 per roast."
              : "The roast costs nothing. The full fix is on its way, and it will be a one-time $5 per roast."}
          </p>

          <div className="mt-8 md:mt-12">
            <PricingPlans headingLevel={2} />
          </div>

          <section aria-labelledby="pricing-faq-title" className="mt-16 max-w-3xl md:mt-24">
            <h2 id="pricing-faq-title" className="headline text-3xl md:text-4xl lg:text-5xl">
              Questions about pricing.
            </h2>
            <div className="mt-6">
              <FaqList items={payments.items} />
            </div>
            <Link href="/faq" className="link-more mt-4 text-base">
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
