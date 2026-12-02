const ITEMS = [
  { q: "Is the roast really free?", a: "Yes. You get the score, the summary and three roasted problems without paying or signing up." },
  { q: "What do I get for $5?", a: "A rewritten hero section, three value propositions and seven specific fixes with exact copy. One payment per roast." },
  { q: "Which pages can you roast?", a: "Any public page. Pages behind a login, localhost and private network addresses are not supported." },
  { q: "How accurate is the AI?", a: "It is opinionated feedback, not a guarantee. Treat the fixes as strong hypotheses and test them." },
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto w-full max-w-3xl scroll-mt-20 px-4 py-20">
      <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">FAQ</h2>
      <div className="mt-8 divide-y divide-border rounded-xl border border-border bg-surface">
        {ITEMS.map((it) => (
          <details key={it.q} className="group p-5">
            <summary className="cursor-pointer list-none font-medium marker:hidden">{it.q}</summary>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
