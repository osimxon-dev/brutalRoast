"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    tag: "Input",
    title: "Paste your URL",
    text: "Any public landing page. No signup, nothing to install, nothing to configure.",
  },
  {
    tag: "Analysis",
    title: "We read it like a stranger",
    text: "The AI looks at a real screenshot and your page copy, then scores it out of 10 without mercy.",
  },
  {
    tag: "Output",
    title: "Fix what it found",
    text: "Three problems free, right away. The full blueprint with rewritten copy is $5.",
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="how" className="scroll-mt-16 border-t border-line bg-bg2 text-fg">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <h2 className="text-4xl font-semibold tracking-[-0.03em] sm:text-7xl">
            How it <em className="font-serif font-normal text-brand-light italic">works</em>
          </h2>
          <div aria-hidden className="mt-10 hidden lg:block">
            <p
              key={active}
              className="animate-in fade-in slide-in-from-bottom-6 text-[12rem] leading-none font-semibold tracking-tighter text-transparent duration-500 [-webkit-text-stroke:1.5px_#8b5cf6]"
            >
              0{active + 1}
            </p>
            <div className="mt-4 flex gap-2">
              {STEPS.map((s, i) => (
                <span
                  key={s.tag}
                  className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-16 bg-brand" : "w-6 bg-line"}`}
                />
              ))}
            </div>
          </div>
        </div>

        <ol>
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              data-i={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="flex min-h-[40vh] items-center lg:min-h-[62vh]"
            >
              <div
                className={`w-full rounded-2xl border p-8 transition-all duration-500 ${
                  i === active
                    ? "border-brand/60 bg-card2 shadow-[0_0_60px_-24px_rgb(139_92_246/0.7)]"
                    : "border-line bg-bg/40 lg:opacity-40"
                }`}
              >
                <p className="font-mono text-sm text-brand-light">
                  0{i + 1} · {s.tag}
                </p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{s.title}</h3>
                <p className="mt-4 max-w-md text-fg2">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
