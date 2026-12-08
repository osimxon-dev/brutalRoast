import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { liveModel } from "@/lib/models";

export const metadata: Metadata = {
  title: "How it works — BrutalRoast",
  description: "What happens between pasting an address and reading your report, what the score means and where the limits are.",
};

// To'liq tuzatish sohalari lib/prompts/roast-system.ts dagi ro'yxatdan (spec 7.1).
const AREAS = [
  { name: "Above the Fold", text: "What a visitor sees before scrolling, and whether it says what the page is for." },
  { name: "Social Proof", text: "Whether anything on the page shows that real people use and trust the product." },
  { name: "Pricing", text: "Whether the price is easy to find and easy to understand." },
  { name: "CTA", text: "Whether the main button is clear about what happens when you press it." },
  { name: "Copy", text: "Whether the words are specific, or could describe any product." },
  { name: "Trust", text: "Whether the page answers the doubts a careful visitor would have." },
  { name: "Navigation", text: "Whether the menu helps visitors move forward or pulls them away." },
];

export default function HowItWorksPage() {
  const live = liveModel();
  const steps = [
    { title: "Paste an address", text: "Any public page works. You need a free account to run a roast." },
    {
      title: "We capture the page",
      text: "Microlink opens the page, takes a screenshot and reads its title, description and text.",
    },
    {
      title: "The model reads it",
      text: `${live.name} looks at the screenshot and reads the copy, the way a first-time visitor would.`,
    },
    {
      title: "You get the report",
      text: "A score out of 10, a short verdict and the three problems to fix first, on a page you can share.",
    },
  ];

  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-[64rem] px-5 py-16 sm:px-6 md:py-24">
          <h1 className="headline text-[clamp(2.75rem,6vw,4.5rem)]">How a roast works.</h1>
          <p className="mt-5 max-w-2xl text-[1.1875rem] text-fg2">
            You paste an address. A model looks at the page the way a first-time visitor would and tells you what to
            fix first.
          </p>

          <ol className="mt-16 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-x-10 md:gap-y-14">
            {steps.map((s, i) => (
              <li key={s.title}>
                <p className="headline text-[clamp(3rem,5vw,4rem)] leading-none text-fg2">{i + 1}</p>
                <h2 className="mt-5 text-2xl tracking-[-0.025em]">{s.title}</h2>
                <p className="mt-2 max-w-md text-fg2">{s.text}</p>
              </li>
            ))}
          </ol>

          <section aria-labelledby="looks-title" className="mt-28 md:mt-36">
            <h2 id="looks-title" className="headline text-[clamp(2rem,4.5vw,3.25rem)]">
              What the model looks at.
            </h2>
            <p className="mt-5 max-w-2xl text-[1.0625rem] text-fg2">
              The free roast names the three biggest problems on your page. Each one points at something you can see or
              read on it, not at general advice. The full fix, coming soon, works through seven areas.
            </p>
            <dl className="card mt-10 grid gap-x-10 gap-y-7 p-8 sm:grid-cols-2 md:p-10">
              {AREAS.map((a) => (
                <div key={a.name}>
                  <dt className="font-semibold">{a.name}</dt>
                  <dd className="mt-1 text-fg2">{a.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="score" aria-labelledby="score-title" className="mt-28 md:mt-36">
            <h2 id="score-title" className="headline text-[clamp(2rem,4.5vw,3.25rem)]">
              What the score means.
            </h2>
            <div className="mt-5 max-w-2xl space-y-4 text-[1.0625rem] text-fg2">
              <p>
                The score runs from 1.0 to 10.0, with one decimal. The model is told that most pages deserve 3 to 6, so
                a 5 is an ordinary page, not a failing one.
              </p>
              <p>A higher score means fewer and smaller problems. It does not predict how many visitors will sign up.</p>
            </div>
          </section>

          <section aria-labelledby="limits-title" className="mt-28 md:mt-36">
            <h2 id="limits-title" className="headline text-[clamp(2rem,4.5vw,3.25rem)]">
              Limits.
            </h2>
            <ul className="mt-6 max-w-2xl list-disc space-y-3 pl-5 text-[1.0625rem] text-fg2">
              <li>Public pages only. Pages behind a login, localhost and private network addresses won&apos;t work.</li>
              <li>Each account can run 5 roasts an hour and 20 a day.</li>
              <li>The report is an opinion. Treat each point as a strong guess and test the change.</li>
            </ul>
          </section>

          <div className="mt-24 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-32">
            <Link href="/roast" className="btn-primary">
              Roast my page
            </Link>
            <Link href="/faq" className="link-more">
              Questions and answers
              <ChevronRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
