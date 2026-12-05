import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { RoastForm } from "@/components/landing/roast-form";
import { InkTrail } from "@/components/landing/ink-trail";
import { GradeCard } from "@/components/landing/grade-card";

const FACTS = ["Free roast in under a minute", "$5 for the full fix", "Public pages only"];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="paper-ruled relative overflow-hidden border-b-2 border-ink bg-bg [--margin-x:1.25rem] sm:[--margin-x:2.25rem]"
    >
      <InkTrail />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-[90rem] flex-col justify-center px-5 py-12 sm:px-8 sm:pl-14 lg:py-10">
        <p className="kicker enter-rise flex items-center gap-2">
          <span aria-hidden className="size-2 bg-brand" />
          AI landing page roast · scored out of 10
        </p>

        <h1 id="hero-title" className="display mt-6 text-[clamp(2.5rem,6.5vw,6.2rem)]">
          <span className="enter-rise block [--d:80ms]">Your landing page</span>
          <span className="enter-rise block [--d:180ms]">
            is{" "}
            <span className="relative inline-block">
              <del className="relative no-underline">
                boring
                <span
                  aria-hidden
                  className="enter-strike absolute -inset-x-[3%] top-[46%] h-[0.1em] -rotate-2 bg-brand [--d:950ms]"
                />
              </del>{" "}
              <ins className="hand enter-write absolute -top-[0.62em] left-[18%] -rotate-6 text-[0.62em] tracking-normal whitespace-nowrap normal-case no-underline [--d:1350ms]">
                fixable.
              </ins>
            </span>
          </span>
        </h1>

        <div className="mt-10 grid items-center gap-12 lg:mt-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p className="enter-rise max-w-xl text-lg leading-relaxed text-fg2 [--d:300ms] sm:text-xl">
              Paste a URL. An AI reads your page the way a stranger does, scores it out of 10, then hands you the
              exact copy to fix it.
            </p>
            <div className="enter-rise mt-8 max-w-2xl [--d:400ms]">
              <RoastForm />
            </div>
            <ul className="enter-rise mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium [--d:500ms]">
              {FACTS.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span aria-hidden className="hand text-xl leading-none">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="#how"
              className="link-draw enter-rise mt-8 inline-flex min-h-11 items-center gap-2 font-semibold [--d:600ms]"
            >
              Watch a roast happen
              <ArrowDown className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <GradeCard />
          </div>
        </div>
      </div>
    </section>
  );
}
