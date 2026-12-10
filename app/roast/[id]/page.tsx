import { Suspense } from "react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { paymentsEnabled } from "@/lib/polar-config";
import { paywallState } from "@/lib/paywall";
import { readRoastResult } from "@/lib/roast-results";
import { getCurrentUser } from "@/lib/supabase/auth-server";
import { FullFix } from "./full-fix";
import { ReportView } from "./report-view";
import { ReportStatus } from "./status";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

type Props = PageProps<"/roast/[id]">;
type MetadataProps = Pick<Props, "params">;

async function reportUrl(id: string) {
  const path = "/roast/" + id;
  const configured = process.env.NEXT_PUBLIC_APP_URL;
  if (configured) return new URL(path, configured);

  const request = await headers();
  const protocol = request.get("x-forwarded-proto") === "https" ? "https" : "http";
  const host = request.get("host") ?? "localhost:3000";
  return new URL(path, protocol + "://" + host);
}

export async function generateMetadata({ params }: MetadataProps): Promise<Metadata> {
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

export default function RoastResultPage({ params, searchParams }: Props) {
  return (
    <>
      <SiteHeader />
      <Suspense
        fallback={
          <main id="main" className="flex-1">
            <p role="status" className="mx-auto w-full max-w-[80rem] px-5 py-16 text-fg2 sm:px-6 lg:px-10">
              Loading roast report…
            </p>
          </main>
        }
      >
        <Report params={params} searchParams={searchParams} />
      </Suspense>
      <SiteFooter />
    </>
  );
}

async function Report({ params, searchParams }: Props) {
  const { id } = await params;
  const { checkout_id: checkoutId } = await searchParams;
  // Bepul qism havolasi bor har kimga ochiq. Pullik qism faqat to'langan roastning egasiga qaytadi
  // (readRoastResult ko'ruvchi id'si bo'yicha hal qiladi).
  const viewer = await getCurrentUser().catch(() => null);
  const result = await readRoastResult(id, viewer?.id ?? null).catch(() => null);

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

  const { roast, isOwner } = result;
  const url = await reportUrl(roast.id);
  const state = paywallState({
    enabled: paymentsEnabled(),
    signedIn: viewer !== null,
    isOwner,
    hasSolution: roast.paid_solution !== null,
    returning: typeof checkoutId === "string" && checkoutId.length > 0,
  });
  const fullFix = <FullFix state={state} roastId={roast.id} solution={roast.paid_solution} />;
  return <ReportView roast={roast} shareUrl={url.href} fullFix={fullFix} />;
}
