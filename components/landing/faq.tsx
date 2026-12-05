"use client";

import { useRef, useState } from "react";

const ITEMS = [
  {
    q: "Is the roast really free?",
    a: "Yes. Make a free account and you get the score, the summary and three roasted problems without paying.",
  },
  {
    q: "What do I get for $5?",
    a: "A rewritten hero section, three value propositions and seven specific fixes with exact copy. One payment per roast.",
  },
  {
    q: "Which pages can you roast?",
    a: "Any public page. Pages behind a login, localhost and private network addresses are not supported.",
  },
  {
    q: "How accurate is the AI?",
    a: "It is opinionated feedback, not a guarantee. Treat the fixes as strong hypotheses and test them.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function pick(i: number) {
    if (timer.current) clearTimeout(timer.current);
    if (open === i) {
      setOpen(null);
      setTyping(false);
      return;
    }
    setOpen(i);
    setTyping(true);
    timer.current = setTimeout(() => setTyping(false), 650);
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="paper-ruled border-b-2 border-ink bg-bg2 [--margin-x:1.25rem] sm:[--margin-x:2.25rem]"
    >
      <div className="mx-auto grid min-h-[100svh] w-full max-w-[90rem] content-center gap-12 px-5 py-20 sm:px-8 sm:pl-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="kicker">FAQ · four honest answers</p>
          <h2 id="faq-title" className="display mt-3 text-4xl sm:text-5xl xl:text-6xl">
            Ask anything
          </h2>
          <p className="hand mt-6 -rotate-2 text-3xl">tap a question. it answers.</p>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-7 lg:col-start-6">
          {ITEMS.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} className="flex flex-col gap-3">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => pick(i)}
                  className={`min-h-11 self-end border-2 border-ink px-5 py-3 text-left text-lg font-semibold transition-[transform,box-shadow,background-color,color] duration-150 sm:text-xl ${
                    isOpen
                      ? "translate-x-1 translate-y-1 bg-ink text-paper shadow-none"
                      : "bg-card2 text-fg shadow-[4px_4px_0_var(--color-ink)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-ink)]"
                  }`}
                >
                  {it.q}
                </button>
                <div id={`faq-${i}`} role="region" aria-label={it.q} hidden={!isOpen}>
                  {isOpen && (
                    <div className="animate-in fade-in slide-in-from-left-4 flex max-w-xl gap-3 border-2 border-ink bg-card2 px-5 py-4 duration-300">
                      <span aria-hidden className="hand text-2xl leading-none">
                        a:
                      </span>
                      {typing && i === open ? (
                        <p className="text-fg3" aria-live="polite">
                          …
                        </p>
                      ) : (
                        <p className="text-fg">{it.a}</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
