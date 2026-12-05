import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ModelsExplorer } from "@/components/models/explorer";
import { MODELS, VENDORS } from "@/lib/models";

export const metadata: Metadata = {
  title: "AI models — BrutalRoast AI",
  description: "The AI models behind landing page critiques: what each one reads, what it costs you in depth, and which one powers BrutalRoast today.",
};

export default function ModelsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1 bg-bg text-fg">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="kicker">Model directory</p>
          <h1 className="display mt-4 max-w-4xl text-5xl text-balance sm:text-7xl">
            {MODELS.length} models from {VENDORS.length} labs
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-fg2">
            A critique starts with a model that can read your page. Compare the ones we track. Exactly one reads your
            roasts today, the rest are listed so you can see what a switch would change.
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
