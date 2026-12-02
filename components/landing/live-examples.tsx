const EXAMPLES = [
  {
    site: "saas-landing.example",
    score: 3.2,
    label: "Generic and forgettable",
    roast: "Your headline says 'The future of work.' So does every other startup. Say what you actually do.",
  },
  {
    site: "agency-site.example",
    score: 5.1,
    label: "Pretty, but nobody knows why",
    roast: "Gorgeous animations, zero proof. Where are the clients, the numbers, the reason to trust you?",
  },
  {
    site: "indie-tool.example",
    score: 7.4,
    label: "Almost there",
    roast: "Clear pitch, strong CTA. Then you buried pricing three clicks deep. Why hide the one thing people want?",
  },
];

export function LiveExamples() {
  return (
    <section id="examples" aria-labelledby="examples-title" className="mx-auto w-full max-w-5xl scroll-mt-20 px-4 py-20">
      <h2 id="examples-title" className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
        Live Examples
      </h2>
      <p className="mt-2 text-center text-muted-foreground">Sample roasts for illustration. Yours will be about your page.</p>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {EXAMPLES.map((ex) => (
          <li key={ex.site} className="flex flex-col rounded-xl border border-border bg-surface p-5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="truncate font-mono text-sm text-muted-foreground">{ex.site}</span>
              <span className={`text-2xl font-bold ${ex.score < 5 ? "text-danger" : "text-brand"}`}>
                {ex.score.toFixed(1)}
                <span className="text-sm text-muted-foreground">/10</span>
              </span>
            </div>
            <p className="mt-3 font-semibold">{ex.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">“{ex.roast}”</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
