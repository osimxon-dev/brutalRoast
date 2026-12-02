import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StatusDot, VendorMark, visionLabel } from "@/components/models/parts";
import { VENDORS, modelsByVendor } from "@/lib/models";

export function generateStaticParams() {
  return VENDORS.map((v) => ({ vendor: v.id }));
}

export async function generateMetadata({ params }: PageProps<"/vendors/[vendor]">): Promise<Metadata> {
  const { vendor } = await params;
  const v = VENDORS.find((x) => x.id === vendor);
  if (!v) return {};
  return { title: `${v.name} models — BrutalRoast AI`, description: v.blurb };
}

export default async function VendorPage({ params }: PageProps<"/vendors/[vendor]">) {
  const { vendor } = await params;
  const v = VENDORS.find((x) => x.id === vendor);
  if (!v) notFound();
  const list = modelsByVendor(v.id);

  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-bg text-fg">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-fg3">
            <Link href="/vendors" className="hover:text-fg">Labs</Link>
          </nav>
          <div className="mt-8 flex items-center gap-5">
            <VendorMark id={v.id} size="lg" />
            <h1 className="text-4xl leading-none font-semibold tracking-[-0.04em] sm:text-6xl">{v.name}</h1>
          </div>
          <p className="mt-6 max-w-2xl text-xl text-fg2">{v.blurb}</p>

          <h2 className="mt-16 text-sm text-fg3">
            {list.length} {list.length === 1 ? "model" : "models"} in the directory
          </h2>
          <div className="mt-4 hidden grid-cols-[minmax(0,2fr)_1fr_1fr_1.2fr_1.2fr] gap-x-6 border-t border-line pt-4 pb-3 text-sm text-fg3 md:grid">
            <span>Model</span>
            <span>Type</span>
            <span>Access</span>
            <span>Reads screenshots</span>
            <span>In BrutalRoast</span>
          </div>
          <ul className="divide-y divide-line border-y border-line md:border-t-0">
            {list.map((m) => (
              <li key={m.slug}>
                <Link
                  href={`/models/${m.slug}`}
                  className="group grid items-center gap-x-6 gap-y-2 py-5 transition-colors hover:bg-card2/60 md:grid-cols-[minmax(0,2fr)_1fr_1fr_1.2fr_1.2fr]"
                >
                  <span className="text-xl font-medium tracking-tight group-hover:text-brand-light">{m.name}</span>
                  <span className="hidden text-fg2 md:block">{m.kind}</span>
                  <span className="hidden text-fg2 md:block">{m.access}</span>
                  <span className="hidden text-fg2 md:block">{visionLabel(m.vision)}</span>
                  <span className="text-sm text-fg3 md:hidden">
                    {m.kind} · {m.access}
                  </span>
                  <StatusDot status={m.status} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
