"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    tag: "Input",
    title: "Paste your URL",
    text: "Any public landing page. Sign up once, nothing to install, nothing to configure.",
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
          <h2 className="text-4xl font-medium tracking-[-0.03em] sm:text-6xl">How it works</h2>
          <div aria-hidden className="mt-10 hidden gap-2 lg:flex">
            {STEPS.map((s, i) => (
              <span
                key={s.tag}
                className={`h-1 rounded-full transition-[width,background-color] duration-300 ${
                  i === active ? "w-16 bg-brand" : "w-6 bg-line"
                }`}
              />
            ))}
          </div>
        </div>

        <ol className="flex flex-col gap-4">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              data-i={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="flex items-center"
            >
              <div
                className={`w-full rounded-2xl border p-8 transition-[border-color,background-color] duration-300 ${
                  i === active ? "border-fg3 bg-card2" : "border-line bg-bg"
                }`}
              >
                <p className="font-mono text-sm text-fg3">
                  0{i + 1} · {s.tag}
                </p>
                <h3 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">{s.title}</h3>
                <p className="mt-4 max-w-md text-fg2">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
