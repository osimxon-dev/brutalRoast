import { Plus } from "lucide-react";

const ITEMS = [
  { q: "Is the roast really free?", a: "Yes. You get the score, the summary and three roasted problems without paying or signing up." },
  { q: "What do I get for $5?", a: "A rewritten hero section, three value propositions and seven specific fixes with exact copy. One payment per roast." },
  { q: "Which pages can you roast?", a: "Any public page. Pages behind a login, localhost and private network addresses are not supported." },
  { q: "How accurate is the AI?", a: "It is opinionated feedback, not a guarantee. Treat the fixes as strong hypotheses and test them." },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 border-t border-line bg-bg2 text-fg">
      <div className="mx-auto w-full max-w-4xl px-4 py-20 sm:px-6 sm:py-28">
        <h2 className="text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">Questions</h2>
        <div className="mt-10 border-t border-line">
          {ITEMS.map((it) => (
            <details key={it.q} className="group border-b border-line py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-medium marker:hidden sm:text-2xl">
                {it.q}
                <Plus className="size-6 shrink-0 text-brand-light transition-transform duration-200 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="mt-4 max-w-2xl text-fg2">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
