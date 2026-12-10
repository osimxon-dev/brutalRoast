import { Reveal } from "@/components/reveal";
import { RoastForm } from "@/components/landing/roast-form";

/** Yakun: oxirgi CTA (spec 8-bo'lim). Modellar va FAQ alohida sahifalarda / alohida bo'limda. */
export function Closing() {
  return (
    <section
      aria-labelledby="cta-title"
      className="mx-auto w-full max-w-[80rem] px-5 pb-28 text-center sm:px-6 lg:px-10 md:pb-40"
    >
      <Reveal className="card px-6 py-16 md:px-12 md:py-24">
        <h2 id="cta-title" className="headline text-[clamp(2.5rem,5.6vw,4.75rem)]">
          Find out what visitors already think.
        </h2>
        <p className="mt-4 text-[1.1875rem] text-fg2">Public pages only. Free account required.</p>
        <div className="mx-auto mt-10 max-w-2xl">
          <RoastForm />
        </div>
      </Reveal>
    </section>
  );
}
