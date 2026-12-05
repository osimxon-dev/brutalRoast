import { Lock } from "lucide-react";
import { ScrollStamp } from "@/components/landing/scroll-stamp";

const ISSUES = ["Headline says nothing", "Three CTAs fight for one click", "No proof above the fold"];

/** Hero'dagi namuna hisobot: o'ylab topilgan .example sayt uchun, ball qizil ruchka bilan o'raladi. */
export function GradeCard() {
  return (
    <div className="relative mx-auto w-full max-w-[30rem] pt-6 pr-6 lg:mx-0 lg:ml-auto">
      <div className="card-ink enter-rise relative bg-card2 [--d:250ms]">
        <div className="flex items-center justify-between gap-4 border-b-2 border-ink px-5 py-3">
          <span className="font-mono text-xs font-semibold tracking-wide uppercase">Roast report</span>
          <span className="truncate font-mono text-xs text-fg2">acmeflow.example</span>
        </div>

        <div className="grid grid-cols-[auto_1fr] items-center gap-5 px-5 pt-6 pb-5">
          <div className="relative px-3 py-1">
            <p className="display text-7xl text-brand tabular-nums sm:text-8xl">3.2</p>
            <svg
              aria-hidden
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -inset-2 size-[calc(100%+1rem)] overflow-visible"
              fill="none"
            >
              <path
                d="M10 55C5 25 30 7 58 8c28 1 38 20 34 42-4 25-30 42-55 40C15 88 6 70 9 50 11 36 25 22 44 18"
                pathLength={1}
                stroke="var(--color-brand)"
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className="enter-draw [--d:900ms]"
              />
            </svg>
          </div>
          <div>
            <p className="font-mono text-xs text-fg2">out of 10</p>
            <p className="display-tight mt-1 text-2xl">Generic and forgettable</p>
          </div>
        </div>

        <ul className="border-t-2 border-ink">
          {ISSUES.map((t, i) => (
            <li
              key={t}
              style={{ "--d": `${1100 + i * 160}ms` } as React.CSSProperties}
              className="group enter-rise flex items-center gap-3 border-b border-line px-5 py-3 last:border-b-0"
            >
              <span aria-hidden className="hand text-2xl leading-none">
                ✕
              </span>
              <span className="relative font-medium">
                {t}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-1/2 h-[2px] origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
                />
              </span>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between gap-3 bg-ink px-5 py-3 text-paper">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <Lock className="size-4" aria-hidden />
            Rewritten hero and 7 fixes
          </span>
          <span className="font-mono text-sm">$5</span>
        </div>
      </div>

      <ScrollStamp className="enter-stamp absolute -top-2 -right-2 size-28 [--d:1600ms] [--r:0deg] sm:size-32">
        <span className="hand text-3xl text-paper">roasted</span>
      </ScrollStamp>
    </div>
  );
}
