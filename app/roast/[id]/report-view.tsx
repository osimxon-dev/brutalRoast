import Link from "next/link";
import { ArrowUpRight, ChevronRight, Lock, X } from "lucide-react";
import type { RoastPublic } from "@/lib/types";
import { ReportScore, ReportShare } from "./report-actions";

const LOCKED = ["Rewritten hero", "3 value props", "7 fixes"];

type Props = {
  roast: Pick<RoastPublic, "url" | "score" | "score_label" | "savage_summary" | "free_points">;
  shareUrl: string;
};

/**
 * Natija sahifasi: bosh sahifadagi namuna hisobot bilan bir xil ko'rinish (karta, oq kataklar, qizil baho).
 * Faqat bepul qism. Qulflangan qismda faqat umumiy sarlavhalar va kulrang chiziqlar, pullik matn yo'q.
 */
export function ReportView({ roast, shareUrl }: Props) {
  const site = new URL(roast.url);

  return (
    <main id="main" className="flex-1">
      <div className="mx-auto w-full max-w-[64rem] px-5 py-10 sm:px-6 md:py-16">
        <p className="flex min-w-0 flex-wrap items-center gap-x-1.5 text-[0.9375rem] text-fg2">
          Roast report for
          <a
            href={site.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 max-w-full items-center gap-1 font-medium text-fg hover:underline hover:underline-offset-4"
          >
            <span className="truncate">{site.host}</span>
            <ArrowUpRight className="size-4 shrink-0" aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </p>

        <article aria-labelledby="verdict" className="card mt-4 p-6 sm:p-10 lg:p-12">
          <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-start md:gap-14">
            <div>
              <ReportScore value={roast.score} />
              <p className="mt-3 text-xl font-semibold tracking-[-0.02em] wrap-anywhere">{roast.score_label}</p>
            </div>
            <h1
              id="verdict"
              className="text-[clamp(1.375rem,2.4vw,2rem)] leading-[1.2] font-semibold tracking-[-0.03em] text-fg wrap-anywhere md:pt-3"
            >
              {roast.savage_summary}
            </h1>
          </div>

          <section aria-labelledby="free-roast" className="mt-10">
            <h2 id="free-roast" className="text-[0.9375rem] font-medium text-fg2">
              Where your page falls short
            </h2>
            <ol className="mt-4 grid gap-3 md:grid-cols-3">
              {roast.free_points.map((point, index) => (
                <li key={index} className="min-w-0 rounded-[1.25rem] bg-bg3 p-5 wrap-anywhere sm:p-6">
                  <span className="inline-flex size-7 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <X className="size-4" strokeWidth={2.5} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-lg leading-snug font-semibold tracking-[-0.02em]">{point.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg2">{point.roast}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="locked-title" className="mt-3 rounded-[1.25rem] bg-bg3 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
              <h2 id="locked-title" className="flex items-center gap-2 text-lg font-semibold tracking-[-0.02em]">
                <Lock className="size-4" aria-hidden />
                The full fix
                <span className="ml-1 rounded-full border border-line px-2.5 py-0.5 text-[0.8125rem] font-medium tracking-normal text-fg2">
                  Coming soon
                </span>
              </h2>
              <Link href="/#pricing" className="link-more">
                See what it includes
                <ChevronRight className="size-4" aria-hidden />
              </Link>
            </div>
            <ul className="mt-4 grid gap-6 sm:grid-cols-3">
              {LOCKED.map((t) => (
                <li key={t}>
                  <p className="text-[0.9375rem] font-medium">{t}</p>
                  <span aria-hidden className="mt-3 block h-2 w-11/12 rounded-full bg-line" />
                  <span aria-hidden className="mt-2 block h-2 w-3/4 rounded-full bg-line" />
                  <span aria-hidden className="mt-2 block h-2 w-5/6 rounded-full bg-line" />
                </li>
              ))}
            </ul>
          </section>
        </article>

        {/* Avval natija, keyin harakatlar: bitta asosiy tugma va ikkinchi darajali ulashish. */}
        <div className="mt-12 flex flex-col items-center gap-6 text-center">
          <div className="flex flex-col items-center gap-3">
            <Link href="/roast" className="btn-primary">
              Roast another page
            </Link>
            <p className="text-[0.9375rem] text-fg2">It only stings the first time.</p>
          </div>
          <ReportShare url={shareUrl} />
        </div>
      </div>
    </main>
  );
}
