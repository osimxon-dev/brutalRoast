import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { StatusDot, VendorMark, visionLabel } from "@/components/models/parts";
import { MODELS, modelBySlug, modelsByVendor, roastFit, vendorById } from "@/lib/models";

export function generateStaticParams() {
  return MODELS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/models/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const m = modelBySlug(slug);
  if (!m) return {};
  return {
    title: `${m.name} — AI models — BrutalRoast AI`,
    description: m.summary,
  };
}

export default async function ModelPage({ params }: PageProps<"/models/[slug]">) {
  const { slug } = await params;
  const m = modelBySlug(slug);
  if (!m) notFound();

  const vendor = vendorById(m.vendor);
  const siblings = modelsByVendor(m.vendor).filter((x) => x.slug !== m.slug);
  const index = MODELS.findIndex((x) => x.slug === m.slug);
  const prev = MODELS[(index - 1 + MODELS.length) % MODELS.length];
  const next = MODELS[(index + 1) % MODELS.length];

  const facts: [string, React.ReactNode][] = [
    ["Vendor", <Link key="v" href={`/vendors/${vendor.id}`} className="underline-offset-4 hover:text-brand-light hover:underline">{vendor.name}</Link>],
    ["Type", m.kind],
    ["Access", m.access],
    ["Reads screenshots", visionLabel(m.vision)],
    ["In BrutalRoast", <StatusDot key="s" status={m.status} />],
  ];

  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-bg text-fg">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-fg3">
            <Link href="/models" className="hover:text-fg">Models</Link>
            <span className="mx-2">/</span>
            <Link href={`/vendors/${vendor.id}`} className="hover:text-fg">{vendor.name}</Link>
          </nav>

          <div className="mt-8 flex items-center gap-5">
            <VendorMark id={m.vendor} size="lg" />
            <div>
              <h1 className="text-4xl leading-none font-semibold tracking-[-0.04em] sm:text-6xl">{m.name}</h1>
              <p className="mt-2 text-fg3">{vendor.name} · {m.kind} · {m.access}</p>
            </div>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-12">
              <p className="max-w-2xl text-xl text-fg2">{m.summary}</p>

              <section aria-labelledby="strengths">
                <h2 id="strengths" className="text-sm text-fg3">What it is good for</h2>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {m.strengths.map((s) => (
                    <li key={s} className="py-4 text-lg">{s}</li>
                  ))}
                </ul>
                <p className="mt-6 text-fg2">
                  <span className="text-fg">Trade-off. </span>
                  {m.tradeoff}
                </p>
              </section>

              <section aria-labelledby="fit" className="rounded-2xl border border-line bg-card2 p-6 sm:p-8">
                <h2 id="fit" className="text-sm text-fg3">Fit for roasting a landing page</h2>
                <p className="mt-3 max-w-2xl text-lg">{roastFit(m)}</p>
                {m.status !== "live" && (
                  <p className="mt-4 text-sm text-fg3">
                    Roasts are written by {MODELS.find((x) => x.status === "live")!.name} today.
                  </p>
                )}
              </section>
            </div>

            <aside>
              <h2 className="text-sm text-fg3">Facts</h2>
              <dl className="mt-4 divide-y divide-line border-y border-line">
                {facts.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-6 py-3">
                    <dt className="text-fg3">{k}</dt>
                    <dd className="text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/roast" className={buttonVariants({ size: "lg" }) + " btn-glow mt-8 h-12 rounded-xl px-6 font-semibold"}>
                Roast my site
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <p className="mt-3 text-sm text-fg3">Free, no signup, public pages only.</p>
            </aside>
          </div>

          {siblings.length > 0 && (
            <section aria-labelledby="more" className="mt-20">
              <h2 id="more" className="text-sm text-fg3">More from {vendor.name}</h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {siblings.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/models/${s.slug}`} className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-brand-light">
                      <span className="text-lg font-medium">{s.name}</span>
                      <span className="text-fg3">{s.kind}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <nav aria-label="Other models" className="mt-20 grid gap-4 sm:grid-cols-2">
            <Link href={`/models/${prev.slug}`} className="group flex items-center gap-3 rounded-xl border border-line p-5 transition-colors hover:border-brand/60">
              <ArrowLeft className="size-4 text-fg3 group-hover:text-brand-light" aria-hidden />
              <span>
                <span className="block text-sm text-fg3">Previous</span>
                <span className="font-medium">{prev.name}</span>
              </span>
            </Link>
            <Link href={`/models/${next.slug}`} className="group flex items-center justify-end gap-3 rounded-xl border border-line p-5 text-right transition-colors hover:border-brand/60">
              <span>
                <span className="block text-sm text-fg3">Next</span>
                <span className="font-medium">{next.name}</span>
              </span>
              <ArrowRight className="size-4 text-fg3 group-hover:text-brand-light" aria-hidden />
            </Link>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
