import { Reveal } from "@/components/reveal";
import { RoastForm } from "@/components/landing/roast-form";

/** Yakun: oxirgi CTA (spec 8-bo'lim). Modellar va FAQ alohida sahifalarda / alohida bo'limda. */
export function Closing() {
  return (
    <section
      aria-labelledby="cta-title"
      className="mx-auto w-full max-w-[80rem] px-5 pb-16 text-center sm:px-6 md:pb-24 lg:px-10"
    >
      <Reveal className="card px-4 py-10 sm:px-8 md:py-16">
        <h2 id="cta-title" className="headline text-3xl md:text-4xl lg:text-5xl">
          Find out what visitors already think.
        </h2>
        <p className="mt-4 text-lg leading-7 text-fg2">Public pages only. Free account required.</p>
        <div className="mx-auto mt-6 max-w-2xl">
          <RoastForm />
        </div>
      </Reveal>
    </section>
  );
}
