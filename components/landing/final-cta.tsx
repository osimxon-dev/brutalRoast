import { RoastForm } from "@/components/landing/roast-form";
import { TerminalDemo } from "@/components/landing/terminal-demo";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-bg text-fg">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(41_37_54/0.55)_1px,transparent_1px),linear-gradient(to_bottom,rgb(41_37_54/0.55)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_60%_at_80%_50%,rgb(139_92_246/0.18),transparent_70%)]"
      />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-bg2 px-3 py-1 text-sm text-fg2">
            <span className="size-1.5 rounded-full bg-brand" />
            Free roast · No signup
          </p>
          <h2 className="mt-6 text-5xl leading-[0.95] font-semibold tracking-[-0.04em] text-balance sm:text-7xl">
            Go on. Paste the <span className="text-brand-light">URL.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-fg2">
            In about 20 seconds you will know what your visitors already think of your page.
          </p>
          <div className="mt-10 max-w-xl">
            <RoastForm />
          </div>
          <p className="mt-4 text-sm text-fg3">Public pages only. Nothing is posted anywhere.</p>
        </div>
        <TerminalDemo />
      </div>
    </section>
  );
}
