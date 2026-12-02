const EXAMPLES = [
  {
    site: "saas-landing.example",
    score: 3.2,
    label: "Generic and forgettable",
    roast: "Your headline says “The future of work.” So does every other startup. Say what you actually do.",
    span: "md:col-span-7",
  },
  {
    site: "agency-site.example",
    score: 5.1,
    label: "Pretty, but nobody knows why",
    roast: "Gorgeous animations, zero proof. Where are the clients, the numbers, the reason to trust you?",
    span: "md:col-span-5",
  },
  {
    site: "indie-tool.example",
    score: 7.4,
    label: "Almost there",
    roast: "Clear pitch, strong CTA. Then you buried pricing three clicks deep. Why hide the one thing people want?",
    span: "md:col-span-12",
  },
];

export function LiveExamples() {
  return (
    <section id="examples" aria-labelledby="examples-title" className="scroll-mt-16 bg-paper text-ink">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <h2 id="examples-title" className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
          Sample roasts
        </h2>
        <p className="mt-3 max-w-lg text-ink/70">Illustrations of the tone. Yours will be about your page.</p>
        <ul className="mt-12 grid gap-6 md:grid-cols-12">
          {EXAMPLES.map((ex) => (
            <li
              key={ex.site}
              className={`flex flex-col justify-between gap-8 border-2 border-ink bg-ink p-6 text-paper shadow-[8px_8px_0_0_#09090b] sm:p-8 ${ex.span}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="truncate font-mono text-sm text-paper/60">{ex.site}</span>
                <span className={`font-display text-5xl font-extrabold ${ex.score < 6 ? "text-danger" : "text-brand"}`}>
                  {ex.score.toFixed(1)}
                  <span className="text-lg text-paper/40">/10</span>
                </span>
              </div>
              <div>
                <p className="font-display text-2xl font-bold">{ex.label}</p>
                <p className="mt-3 max-w-2xl text-paper/75">{ex.roast}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
