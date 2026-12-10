import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ModelsExplorer } from "@/components/models/explorer";
import { MODELS, VENDORS } from "@/lib/models";

export const metadata: Metadata = {
  title: "AI models — BrutalRoast",
  description:
    "The AI models behind landing page critiques: what each one reads, and which one powers BrutalRoast today.",
};

export default function ModelsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-[80rem] px-5 py-16 sm:px-6 lg:px-10 md:py-24">
          <h1 className="headline text-[clamp(2.75rem,6vw,4.5rem)]">
            {MODELS.length} models from {VENDORS.length} labs.
          </h1>
          <p className="mt-5 max-w-2xl text-[1.1875rem] text-fg2">
            A roast starts with a model that can read your page. One writes your roasts today. The rest are listed so
            you can see what a switch would change.
          </p>
          <div className="mt-14">
            <ModelsExplorer />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
