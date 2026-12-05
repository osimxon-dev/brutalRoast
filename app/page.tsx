import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/landing/hero";
import { RoastMarquee } from "@/components/landing/roast-marquee";
import { Autopsy } from "@/components/landing/autopsy";
import { HeadlineTest } from "@/components/landing/headline-test";
import { Sins } from "@/components/landing/sins";
import { Pricing } from "@/components/landing/pricing";
import { ModelsTeaser } from "@/components/landing/models-teaser";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <RoastMarquee />
        <Autopsy />
        <HeadlineTest />
        <Sins />
        <Pricing />
        <ModelsTeaser />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
