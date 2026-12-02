import { RoastForm } from "@/components/landing/roast-form";
import { TerminalDemo } from "@/components/landing/terminal-demo";

export function FinalCta() {
  return (
    <section className="border-t border-line bg-bg text-fg">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-bg2 px-3 py-1 text-sm text-fg2">
            <span className="size-1.5 rounded-full bg-brand" />
            Free roast · No signup
          </p>
          <h2 className="mt-6 text-5xl leading-[0.95] font-semibold tracking-[-0.04em] text-balance sm:text-7xl">
            Go on. Paste the <span className="text-brand-light">URL.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-fg2">
            Find out what your visitors already think of your page.
          </p>
          <div className="mt-10 max-w-xl">
            <RoastForm />
          </div>
          <p className="mt-4 text-sm text-fg3">Public pages only.</p>
        </div>
        <TerminalDemo />
      </div>
    </section>
  );
}
