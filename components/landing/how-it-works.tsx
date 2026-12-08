import Link from "next/link";
import { ChevronRight } from "lucide-react";

const STEPS = [
  { title: "Paste", text: "Enter the address of any public page." },
  { title: "Read", text: "The model looks at a screenshot and reads the copy, the way a first-time visitor would." },
  { title: "Fix", text: "You get a score out of 10 and the three problems to fix first." },
];

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="mx-auto w-full max-w-[64rem] px-5 py-28 sm:px-6 md:py-40">
      <h2 id="how-title" className="headline text-[clamp(2.25rem,5vw,3.75rem)]">
        How it works.
      </h2>
      <ol className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-10">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <p className="headline text-[clamp(3.5rem,6vw,5rem)] leading-none text-fg2">{i + 1}</p>
            <h3 className="mt-6 text-2xl tracking-[-0.025em]">{s.title}</h3>
            <p className="mt-2 max-w-xs text-fg2">{s.text}</p>
          </li>
        ))}
      </ol>
      <Link href="/how-it-works" className="link-more mt-12 text-[1.0625rem]">
        How a roast works
        <ChevronRight className="size-4" aria-hidden />
      </Link>
    </section>
  );
}
