import { Suspense } from "react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { readRoastResult } from "@/lib/roast-results";
import { ReportView } from "./report-view";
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
          <main id="main" className="flex-1">
            <p role="status" className="mx-auto w-full max-w-[64rem] px-5 py-16 text-fg2 sm:px-6">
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
  return <ReportView roast={roast} shareUrl={url.href} />;
}
