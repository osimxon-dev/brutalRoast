import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/landing/hero";
import { ExampleReport } from "@/components/landing/example-report";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Pricing } from "@/components/landing/pricing";
import { Faq } from "@/components/landing/faq";
import { Closing } from "@/components/landing/closing";
import { liveModel } from "@/lib/models";
import { LANDING_EXAMPLE } from "@/lib/landing-example";

// JS o'chiq bo'lsa: pin va yashirin qismlar yo'q, hisobot to'liq va statik ko'rinadi.
const NO_SCRIPT_CSS = `
.zoom{height:auto!important}
.zoom-stage{position:relative!important;height:auto!important;overflow:visible!important;padding-bottom:5rem!important}
.zoom-hero,.zoom-card,.zoom-score,.zoom-pt-0,.zoom-pt-1,.zoom-pt-2,.zoom-locked{opacity:1!important;transform:none!important}
.zoom-score-ghost{display:none!important}
.steps{height:auto!important}
.steps-stage{position:static!important;height:auto!important;display:block!important;padding-top:0!important}
.steps-visual,.steps-line{display:none!important}
.steps-stage > div{padding-block:4rem!important}
`;

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero score={LANDING_EXAMPLE.score}>
          <ExampleReport />
        </Hero>
        <HowItWorks modelName={liveModel().name} />
        <Pricing />
        <Faq />
        <Closing />
      </main>
      <SiteFooter />
      <noscript>
        <style>{NO_SCRIPT_CSS}</style>
      </noscript>
    </>
  );
}
