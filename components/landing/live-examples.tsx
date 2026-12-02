import { RoastMock } from "@/components/landing/roast-mock";
import { Tilt } from "@/components/landing/tilt";
import { Reveal } from "@/components/landing/reveal";

const EXAMPLES = [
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
    <section id="examples" aria-labelledby="examples-title" className="scroll-mt-16 bg-bg text-fg">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <h2 id="examples-title" className="text-4xl font-semibold tracking-[-0.03em] sm:text-7xl">
            Sample <em className="font-serif font-normal text-brand-light italic">roasts</em>
          </h2>
          <p className="mt-3 max-w-lg text-fg2">Illustrations of the tone. Move over the card.</p>
        </Reveal>
        <div className="mt-16 grid items-center gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <Tilt>
              <RoastMock />
            </Tilt>
          </Reveal>
          <ul className="flex flex-col gap-5 md:col-span-5 md:translate-y-10">
            {EXAMPLES.map((ex, i) => (
              <li key={ex.site} className={i === 1 ? "md:-translate-x-8" : ""}>
                <Reveal delay={120 * (i + 1)}>
                  <div className="flex flex-col gap-6 rounded-2xl border border-line bg-card2 p-6 transition-colors duration-300 hover:border-brand/50">
                    <div className="flex items-start justify-between gap-4">
                      <span className="truncate font-mono text-sm text-fg3">{ex.site}</span>
                      <span
                        className={`text-5xl font-semibold tracking-tight ${ex.score < 6 ? "text-danger" : "text-brand-light"}`}
                      >
                        {ex.score.toFixed(1)}
                        <span className="text-lg text-fg3">/10</span>
                      </span>
                    </div>
                    <div>
                      <p className="text-xl font-semibold">{ex.label}</p>
                      <p className="mt-2 text-fg2">{ex.roast}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
