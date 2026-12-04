import { Suspense } from "react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowUpRight, Flame } from "lucide-react";
import { readRoastResult } from "@/lib/roast-results";
import { getCurrentUser } from "@/lib/supabase/auth-server";
import { ReportScore, ReportShare } from "./report-actions";
import { ReportStatus } from "./status";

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
    const user = await getCurrentUser();
    const result = await readRoastResult(id, user?.id ?? null);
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
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-5xl px-5 py-16">
          <p role="status" className="text-muted-foreground">Loading roast report…</p>
        </main>
      }
    >
      <Report params={params} />
    </Suspense>
  );
}

async function Report({ params }: Props) {
  const { id } = await params;
  const user = await getCurrentUser();
  // Natija faqat egasiga: login qilmagan foydalanuvchi avval kirishi kerak.
  if (!user) redirect(`/login?message=${encodeURIComponent("Natijani ko'rish uchun tizimga kiring.")}`);

  const result = await readRoastResult(id, user.id).catch(() => null);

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
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 sm:px-8 sm:py-12">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <Flame className="size-5 text-brand" aria-hidden="true" /> BrutalRoast AI
        </Link>
        <ReportShare url={url.href} />
      </header>

      <section
        aria-labelledby="verdict"
        className="grid gap-6 rounded-2xl border border-brand/30 bg-linear-to-br from-brand/10 to-surface p-5 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8 sm:p-8"
      >
        <div className="border-b border-border pb-5 sm:border-r sm:border-b-0 sm:pr-8 sm:pb-0">
          <p className="mb-2 text-sm font-semibold text-muted-foreground">Roast score</p>
          <ReportScore value={roast.score} />
          <p className="mt-3 max-w-52 text-sm font-bold wrap-anywhere">{roast.score_label}</p>
        </div>
        <div className="min-w-0">
          <a
            href={site.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-3 inline-flex min-h-11 max-w-full items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
          >
            <span className="truncate">{site.host}</span><ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
          </a>
          <h1 id="verdict" className="text-2xl leading-tight font-bold tracking-tight wrap-anywhere sm:text-3xl">
            {roast.savage_summary}
          </h1>
        </div>
      </section>

      <section aria-labelledby="free-roast" className="mt-10 sm:mt-12">
        <h2 id="free-roast" className="mb-4 text-xl font-bold tracking-tight sm:text-2xl">
          Where your page falls short
        </h2>
        <ul className="grid gap-3 md:grid-cols-3">
          {roast.free_points.map((point, index) => (
            <li key={index} className="min-w-0 rounded-xl border border-border bg-surface p-5 wrap-anywhere">
              <h3 className="font-semibold">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.roast}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
