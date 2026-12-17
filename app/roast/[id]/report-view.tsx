import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { RoastPublic } from "@/lib/types";
import { ReportScore, ReportShare } from "./report-actions";

type Props = {
  roast: Pick<RoastPublic, "url" | "score" | "score_label" | "savage_summary" | "free_points">;
  shareUrl: string;
  /** "The full fix" qismi: holatini page.tsx tanlaydi (FullFix). */
  fullFix: ReactNode;
};

/**
 * Natija sahifasi: bosh sahifadagi namuna hisobot bilan bir xil ko'rinish (karta, oq kataklar, qizil baho).
 * Bepul qism shu yerda; "The full fix" qismi tayyor holda keladi (fullFix) va pullik matn faqat to'lagan egasiga yetadi.
 */
export function ReportView({ roast, shareUrl, fullFix }: Props) {
  const site = new URL(roast.url);

  return (
    <main id="main" className="flex-1">
      <div className="mx-auto w-full max-w-[80rem] px-5 py-8 sm:px-6 lg:px-10 md:py-12">
        <p className="flex min-w-0 flex-wrap items-center gap-x-1.5 text-sm text-fg2">
          Roast report for
          <a
            href={site.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 min-w-0 max-w-full items-center gap-1 font-medium text-fg hover:underline hover:underline-offset-4"
          >
            <span className="truncate">{site.host}</span>
            <ArrowUpRight className="size-4 shrink-0" aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </p>

        <article aria-labelledby="verdict" className="card mt-4 p-4 sm:p-6 lg:p-8">
          <div className="grid gap-4 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:items-start md:gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
            <div className="min-w-0">
              <ReportScore value={roast.score} />
              <p className="mt-2 text-xl font-semibold tracking-[-0.02em] wrap-anywhere">{roast.score_label}</p>
            </div>
            <h1
              id="verdict"
              className="min-w-0 text-2xl leading-tight lg:text-3xl font-semibold tracking-[-0.03em] text-fg wrap-anywhere md:pt-3"
            >
              {roast.savage_summary}
            </h1>
          </div>

          <section aria-labelledby="free-roast" className="mt-6 lg:mt-8">
            <h2 id="free-roast" className="text-[0.9375rem] font-medium text-fg2">
              Where your page falls short
            </h2>
            <ol className="mt-4 grid gap-3 lg:grid-cols-3">
              {roast.free_points.map((point, index) => (
                <li key={index} className="min-w-0 rounded-[1.25rem] bg-bg3 p-4 wrap-anywhere lg:p-5">
                  <span className="inline-flex size-7 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <X className="size-4" strokeWidth={2.5} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-lg leading-snug font-semibold tracking-[-0.02em]">{point.title}</h3>
                  <p className="mt-2 text-base leading-7 text-fg2">{point.roast}</p>
                </li>
              ))}
            </ol>
          </section>

          {fullFix}
        </article>

        {/* Avval natija, keyin harakatlar: bitta asosiy tugma va ikkinchi darajali ulashish. */}
        <div className="mt-8 flex flex-col items-center gap-4 text-center md:mt-10">
          <div className="flex w-full flex-col items-center gap-3 sm:w-auto">
            <Link href="/roast" className="btn-primary w-full sm:w-auto">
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
