import { RoastForm } from "@/components/landing/roast-form";
import { TerminalDemo } from "@/components/landing/terminal-demo";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden border-b-2 border-ink bg-brand-deep text-paper">
      <div className="mx-auto grid min-h-[100svh] w-full max-w-[90rem] content-center items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="font-mono text-sm">Sign up free · your roast in under a minute</p>
          <h2 id="cta-title" className="display mt-5 text-[clamp(3rem,7.4vw,7.5rem)]">
            Go on.
            <br />
            Paste the URL
          </h2>
          <p className="mt-6 max-w-md text-xl">Find out what your visitors already think of your page.</p>
          <div className="mt-10 max-w-2xl">
            <RoastForm tone="brand" />
          </div>
          <p className="hand mt-6 -rotate-2 text-3xl text-paper">public pages only. no hard feelings.</p>
        </div>
        <div className="lg:col-span-5">
          <TerminalDemo />
        </div>
      </div>
    </section>
  );
}
