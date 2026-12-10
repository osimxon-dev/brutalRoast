import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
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
    title: `${m.name} — AI models — BrutalRoast`,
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
    [
      "Vendor",
      <Link key="v" href={`/vendors/${vendor.id}`} className="text-link hover:underline">
        {vendor.name}
      </Link>,
    ],
    ["Type", m.kind],
    ["Access", m.access],
    ["Reads screenshots", visionLabel(m.vision)],
    ["In BrutalRoast", <StatusDot key="s" status={m.status} />],
  ];

  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-[80rem] px-5 py-12 sm:px-6 lg:px-10 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-fg2">
            <Link href="/models" className="hover:text-fg hover:underline">
              Models
            </Link>
            <span className="mx-2">/</span>
            <Link href={`/vendors/${vendor.id}`} className="hover:text-fg hover:underline">
              {vendor.name}
            </Link>
          </nav>

          <div className="mt-8 flex items-center gap-5">
            <VendorMark id={m.vendor} size="lg" />
            <div>
              <h1 className="headline text-[clamp(2.25rem,5vw,3.75rem)]">{m.name}</h1>
              <p className="mt-2 text-fg2">
                {vendor.name} · {m.kind} · {m.access}
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-12">
              <p className="max-w-2xl text-[1.375rem] leading-snug tracking-[-0.02em]">{m.summary}</p>

              <section aria-labelledby="strengths">
                <h2 id="strengths" className="text-xl tracking-[-0.02em]">
                  What it is good for
                </h2>
                <ul className="card mt-4 divide-y divide-line px-6">
                  {m.strengths.map((s) => (
                    <li key={s} className="py-4">
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-fg2">
                  <span className="font-medium text-fg">Trade-off. </span>
                  {m.tradeoff}
                </p>
              </section>

              <section aria-labelledby="fit" className="card p-6 sm:p-8">
                <h2 id="fit" className="text-xl tracking-[-0.02em]">
                  Fit for roasting a landing page
                </h2>
                <p className="mt-3 max-w-2xl text-fg2">{roastFit(m)}</p>
                {m.status !== "live" && (
                  <p className="mt-4 text-sm text-fg2">
                    Roasts are written by {MODELS.find((x) => x.status === "live")!.name} today.
                  </p>
                )}
              </section>
            </div>

            <aside aria-labelledby="facts">
              <h2 id="facts" className="text-xl tracking-[-0.02em]">
                Facts
              </h2>
              <dl className="card mt-4 divide-y divide-line px-6">
                {facts.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-6 py-3.5">
                    <dt className="text-fg2">{k}</dt>
                    <dd className="text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/roast" className="btn-primary mt-8">
                Roast my page
              </Link>
              <p className="mt-3 text-sm text-fg2">The roast is free. Public pages only.</p>
            </aside>
          </div>

          {siblings.length > 0 && (
            <section aria-labelledby="more" className="mt-20">
              <h2 id="more" className="text-xl tracking-[-0.02em]">
                More from {vendor.name}
              </h2>
              <ul className="card mt-4 divide-y divide-line overflow-hidden">
                {siblings.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/models/${s.slug}`}
                      className="flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-line/30"
                    >
                      <span className="font-medium">{s.name}</span>
                      <span className="text-sm text-fg2">{s.kind}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <nav aria-label="Other models" className="mt-20 grid gap-3 sm:grid-cols-2">
            <Link
              href={`/models/${prev.slug}`}
              className="card flex items-center gap-3 p-6 transition-colors hover:bg-line/40"
            >
              <ChevronLeft className="size-5 text-fg2" aria-hidden />
              <span>
                <span className="block text-sm text-fg2">Previous</span>
                <span className="font-medium">{prev.name}</span>
              </span>
            </Link>
            <Link
              href={`/models/${next.slug}`}
              className="card flex items-center justify-end gap-3 p-6 text-right transition-colors hover:bg-line/40"
            >
              <span>
                <span className="block text-sm text-fg2">Next</span>
                <span className="font-medium">{next.name}</span>
              </span>
              <ChevronRight className="size-5 text-fg2" aria-hidden />
            </Link>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
