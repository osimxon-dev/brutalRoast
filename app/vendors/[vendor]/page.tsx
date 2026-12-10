import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StatusDot, VendorMark, visionLabel } from "@/components/models/parts";
import { VENDORS, modelsByVendor } from "@/lib/models";

const COLS = "md:grid-cols-[minmax(0,2fr)_1fr_1fr_1.2fr_1.2fr]";

export function generateStaticParams() {
  return VENDORS.map((v) => ({ vendor: v.id }));
}

export async function generateMetadata({ params }: PageProps<"/vendors/[vendor]">): Promise<Metadata> {
  const { vendor } = await params;
  const v = VENDORS.find((x) => x.id === vendor);
  if (!v) return {};
  return { title: `${v.name} models — BrutalRoast`, description: v.blurb };
}

export default async function VendorPage({ params }: PageProps<"/vendors/[vendor]">) {
  const { vendor } = await params;
  const v = VENDORS.find((x) => x.id === vendor);
  if (!v) notFound();
  const list = modelsByVendor(v.id);

  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-[80rem] px-5 py-12 sm:px-6 lg:px-10 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-fg2">
            <Link href="/vendors" className="hover:text-fg hover:underline">
              Labs
            </Link>
          </nav>
          <div className="mt-8 flex items-center gap-5">
            <VendorMark id={v.id} size="lg" />
            <h1 className="headline text-[clamp(2.25rem,5vw,3.75rem)]">{v.name}</h1>
          </div>
          <p className="mt-6 max-w-2xl text-[1.1875rem] text-fg2">{v.blurb}</p>

          <h2 className="mt-16 text-xl tracking-[-0.02em]">
            {list.length} {list.length === 1 ? "model" : "models"} in the directory
          </h2>
          <div className="card mt-4 overflow-hidden">
            <div className={`hidden gap-x-6 px-6 pt-5 pb-3 text-sm text-fg2 md:grid ${COLS}`}>
              <span>Model</span>
              <span>Type</span>
              <span>Access</span>
              <span>Reads screenshots</span>
              <span>In BrutalRoast</span>
            </div>
            <ul className="divide-y divide-line md:border-t md:border-line">
              {list.map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/models/${m.slug}`}
                    className={`grid items-center gap-x-6 gap-y-2 px-5 py-5 transition-colors hover:bg-line/30 sm:px-6 ${COLS}`}
                  >
                    <span className="text-[1.0625rem] font-semibold tracking-[-0.02em]">{m.name}</span>
                    <span className="hidden text-fg2 md:block">{m.kind}</span>
                    <span className="hidden text-fg2 md:block">{m.access}</span>
                    <span className="hidden text-fg2 md:block">{visionLabel(m.vision)}</span>
                    <span className="text-sm text-fg2 md:hidden">
                      {m.kind} · {m.access}
                    </span>
                    <StatusDot status={m.status} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
