"use client";

import { useRef, useState } from "react";

const ITEMS = [
  { q: "Is the roast really free?", a: "Yes. You get the score, the summary and three roasted problems without paying or signing up." },
  { q: "What do I get for $5?", a: "A rewritten hero section, three value propositions and seven specific fixes with exact copy. One payment per roast." },
  { q: "Which pages can you roast?", a: "Any public page. Pages behind a login, localhost and private network addresses are not supported." },
  { q: "How accurate is the AI?", a: "It is opinionated feedback, not a guarantee. Treat the fixes as strong hypotheses and test them." },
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
    <section id="faq" className="scroll-mt-16 border-t border-line bg-bg2 text-fg">
      <div className="mx-auto w-full max-w-4xl px-4 py-20 sm:px-6 sm:py-28">
        <h2 className="text-4xl font-semibold tracking-[-0.03em] sm:text-7xl">
          Ask <em className="font-serif font-normal text-brand-light italic">anything</em>
        </h2>
        <p className="mt-3 text-fg2">Tap a question. It answers.</p>
        <div className="mt-12 flex flex-col gap-4">
          {ITEMS.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} className="flex flex-col gap-3">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => pick(i)}
                  className={`self-end rounded-2xl rounded-br-sm border px-5 py-3 text-left text-lg font-medium transition-colors duration-200 sm:text-xl ${
                    isOpen
                      ? "border-transparent bg-gradient-to-br from-brand to-brand-deep text-white shadow-[0_8px_30px_-10px_rgb(139_92_246/0.8)]"
                      : "border-line bg-card2 text-fg hover:border-brand/60"
                  }`}
                >
                  {it.q}
                </button>
                <div id={`faq-${i}`} role="region" aria-label={it.q} hidden={!isOpen}>
                  {isOpen && (
                    <div className="animate-in fade-in slide-in-from-left-4 max-w-xl rounded-2xl rounded-bl-sm border border-line bg-bg px-5 py-4 duration-300">
                      {typing && i === open ? (
                        <span className="flex h-6 items-center gap-1.5" aria-label="Typing">
                          {[0, 1, 2].map((d) => (
                            <span
                              key={d}
                              className="size-2 animate-bounce rounded-full bg-brand-light"
                              style={{ animationDelay: `${d * 120}ms` }}
                            />
                          ))}
                        </span>
                      ) : (
                        <p className="text-fg2">{it.a}</p>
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
