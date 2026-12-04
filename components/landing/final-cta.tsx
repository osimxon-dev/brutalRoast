import { RoastForm } from "@/components/landing/roast-form";
import { TerminalDemo } from "@/components/landing/terminal-demo";

export function FinalCta() {
  return (
    <section className="border-t border-line bg-bg text-fg">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="font-mono text-sm text-fg3">Sign up free. Get your roast in under a minute.</p>
          <h2 className="mt-6 text-5xl leading-[0.95] font-medium tracking-[-0.04em] text-balance sm:text-7xl">
            Go on. Paste the URL
          </h2>
          <p className="mt-6 max-w-md text-lg text-fg2">Find out what your visitors already think of your page</p>
          <div className="mt-10 max-w-xl">
            <RoastForm />
          </div>
          <p className="mt-4 text-sm text-fg3">Public pages only</p>
        </div>
        <TerminalDemo />
      </div>
    </section>
  );
}
