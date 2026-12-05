import { Suspense } from "react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Flame } from "lucide-react";
import { readRoastResult } from "@/lib/roast-results";
import { ReportScore, ReportShare } from "./report-actions";
import { ReportStatus } from "./status";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

type Props = Pick<PageProps<"/roast/[id]">, "params">;

async function reportUrl(id: string) {
  const path = "/roast/" + id;
  const configured = process.env.NEXT_PUBLIC_APP_URL;
  if (configured) return new URL(path, configured);

  const request = await headers();
  const protocol = request.get("x-forwarded-proto") === "https" ? "https" : "http";
  const host = request.get("host") ?? "localhost:3000";
  return new URL(path, protocol + "://" + host);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  try {
    // Metadata faqat bepul qismdan yasaladi, shuning uchun ko'ruvchi kerak emas.
    const result = await readRoastResult(id, null);
    if (result.status === "missing") {
      return { title: "Roast not found | BrutalRoast AI", robots: { index: false } };
    }
    if (result.status === "incomplete") {
      return { title: "Report unavailable | BrutalRoast AI", robots: { index: false } };
    }

    const { roast } = result;
    const url = await reportUrl(roast.id);
    const image = new URL(url.pathname + "/opengraph-image", url);
    const title = roast.score.toFixed(1) + "/10 · " + roast.score_label + " | BrutalRoast AI";
    const description = roast.savage_summary;

    return {
      metadataBase: new URL(url.origin),
      title,
      description,
      alternates: { canonical: url },
      // Natija shaxsiy: qidiruvga chiqmasin (sitemap'da ham yo'q).
      robots: { index: false },
      openGraph: { title, description, url, type: "website", siteName: "BrutalRoast AI" },
      twitter: { card: "summary_large_image", title, description, images: [image] },
    };
  } catch {
    return { title: "Report unavailable | BrutalRoast AI", robots: { index: false } };
  }
}

export default function RoastResultPage({ params }: Props) {
  return (
    <>
      <SiteHeader />
      <Suspense
        fallback={
          <main id="main" className="paper-ruled flex-1 bg-bg">
            <p role="status" className="mx-auto w-full max-w-[90rem] px-5 py-16 font-mono text-fg2 sm:px-8 sm:pl-14">
              Loading roast report…
            </p>
          </main>
        }
      >
        <Report params={params} />
      </Suspense>
      <SiteFooter />
    </>
  );
}

async function Report({ params }: Props) {
  const { id } = await params;
  // Sahifa faqat bepul qismni ko'rsatadi: havolasi bor har kim ko'ra oladi (ulashish uchun).
  // Pullik qism UI'ga qo'shilganda shu yerda getCurrentUser() ning id'si uzatiladi.
  const result = await readRoastResult(id, null).catch(() => null);

  if (!result) {
    return (
      <ReportStatus
        title="This report is temporarily unavailable"
        message="Refresh the page to try again in a moment."
      />
    );
  }
  if (result.status === "missing") notFound();
  if (result.status === "incomplete") {
    return (
      <ReportStatus
        title="This roast has no report"
        message="It was saved before reports were available. Start a new roast to get your score and feedback."
      />
    );
  }

  const { roast } = result;
  const url = await reportUrl(roast.id);
  const site = new URL(roast.url);

  return (
    <main
      id="main"
      className="paper-ruled flex-1 bg-bg text-fg [--margin-x:1.25rem] sm:[--margin-x:2.25rem]"
    >
      <div className="mx-auto w-full max-w-[90rem] px-5 py-12 sm:px-8 sm:py-16 sm:pl-14">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <p className="kicker flex flex-wrap items-center gap-2">
            Roast report ·
            <a
              href={site.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw inline-flex min-h-11 max-w-full items-center gap-1 font-semibold text-fg"
            >
              <span className="truncate">{site.host}</span>
              <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </p>
          <ReportShare url={url.href} />
        </div>

        <section aria-labelledby="verdict" className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-4">
            <div className="relative w-fit px-4 py-2">
              <ReportScore value={roast.score} />
              <svg
                aria-hidden
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -inset-3 size-[calc(100%+1.5rem)] overflow-visible"
                fill="none"
              >
                <path
                  d="M10 55C5 25 30 7 58 8c28 1 38 20 34 42-4 25-30 42-55 40C15 88 6 70 9 50 11 36 25 22 44 18"
                  pathLength={1}
                  stroke="var(--color-brand)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  className="enter-draw [--d:700ms]"
                />
              </svg>
            </div>
            <p className="hand mt-4 -rotate-2 text-3xl wrap-anywhere">{roast.score_label}</p>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <p className="kicker">The verdict</p>
            <h1 id="verdict" className="display-tight mt-3 text-3xl wrap-anywhere sm:text-4xl xl:text-5xl">
              {roast.savage_summary}
            </h1>
          </div>
        </section>

        <section aria-labelledby="free-roast" className="mt-20">
          <h2 id="free-roast" className="display text-3xl sm:text-4xl">
            Where your page falls short
          </h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {roast.free_points.map((point, index) => (
              <li
                key={index}
                style={{ "--d": `${200 + index * 120}ms` } as React.CSSProperties}
                className="card-ink enter-rise min-w-0 p-6 wrap-anywhere"
              >
                <p className="hand text-3xl leading-none">✕ {String(index + 1).padStart(2, "0")}</p>
                <h3 className="display-tight mt-4 text-2xl">{point.title}</h3>
                <p className="mt-3 leading-relaxed text-fg2">{point.roast}</p>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-16 flex flex-wrap items-center gap-6 border-t-2 border-ink pt-8">
          <Link href="/roast" className="btn-ink">
            <Flame className="size-4" aria-hidden="true" />
            Roast another page
          </Link>
          <p className="hand -rotate-2 text-2xl">it only stings the first time.</p>
        </div>
      </div>
    </main>
  );
}
