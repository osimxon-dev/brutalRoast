import { ChevronRight, Lock, X } from "lucide-react";
import { LANDING_EXAMPLE } from "@/lib/landing-example";

const LOCKED = ["Rewritten hero", "3 value props", "7 fixes"];

/**
 * Bosh sahifadagi namuna hisobot kartasi. Bitta element: hero sahnasida kichik turadi va scroll bilan kattalashadi.
 * Faqat bepul qism. Qulflangan qismda faqat umumiy sarlavhalar va kulrang chiziqlar, pullik matn yo'q.
 * Kontent DOM'da tartib bilan turadi; ko'rinish (opacity, transform) faqat vizual.
 */
export function ExampleReport() {
  const r = LANDING_EXAMPLE;
  return (
    <article id="example" aria-labelledby="example-title" className="card p-4 text-left sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="rounded-full bg-fg px-3 py-1 text-[0.8125rem] font-medium text-bg">Example</span>
        <h2 id="example-title" className="text-[0.9375rem] font-medium text-fg2">
          Roast report for {r.host}
        </h2>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:items-start md:gap-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <div className="relative">
          {/* Baho chiqquncha uning o'rnida bo'sh oq katak turadi (boshqa kataklar kabi). */}
          <span className="zoom-score-ghost absolute -inset-3 rounded-[1.25rem] bg-bg3" />
          <div className="zoom-score relative">
            <p className="headline text-7xl md:text-8xl lg:text-9xl leading-none text-accent tabular-nums">
              <span className="sr-only">Score: {r.score.toFixed(1)} out of 10</span>
              <span className="zoom-score-num" />
            </p>
            <p className="mt-3 text-xl font-semibold tracking-[-0.02em]">{r.score_label}</p>
          </div>
        </div>
        <p className="zoom-sum text-2xl leading-tight lg:text-3xl font-semibold tracking-[-0.035em] text-fg md:pt-3">
          {r.savage_summary}
        </p>
      </div>

      <ol className="mt-6 grid gap-3 lg:grid-cols-3">
        {r.free_points.map((pt, i) => (
          // Oq katak boshidan ko'rinadi (hisobot shakli), ichidagi matn scroll bilan chiqadi.
          <li key={pt.title} className="report-tile rounded-[1.25rem] bg-bg3 p-4 lg:p-5">
            <div className={`zoom-pt-${i}`}>
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-accent/10 text-accent">
                <X className="size-4" strokeWidth={2.5} />
              </span>
              <h3 className="mt-4 text-lg leading-snug font-semibold tracking-[-0.02em]">{pt.title}</h3>
              <p className="mt-2 text-base leading-7 text-fg2">{pt.roast}</p>
            </div>
          </li>
        ))}
      </ol>

      <section aria-labelledby="locked-title" className="mt-3 rounded-[1.25rem] bg-bg3 p-4 lg:p-5">
        <div className="zoom-locked">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <h3 id="locked-title" className="flex items-center gap-2 text-lg font-semibold tracking-[-0.02em]">
              <Lock className="size-4" />
              The full fix
            </h3>
            <a href="/pricing" className="link-more">
              See what it includes
              <ChevronRight className="size-4" aria-hidden />
            </a>
          </div>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {LOCKED.map((t) => (
              <li key={t}>
                <p className="text-[0.9375rem] font-medium">{t}</p>
                <span className="mt-3 block h-2 w-11/12 rounded-full bg-line" />
                <span className="mt-2 hidden h-2 sm:block w-3/4 rounded-full bg-line" />
                <span className="mt-2 hidden h-2 sm:block w-5/6 rounded-full bg-line" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
