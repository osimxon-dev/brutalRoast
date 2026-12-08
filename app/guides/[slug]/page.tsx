import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DocSections } from "@/components/doc-sections";
import { GUIDES, guideBySlug } from "@/lib/guides";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = guideBySlug(slug);
  if (!g) return {};
  return {
    title: `${g.title} — Guides — BrutalRoast`,
    description: g.summary,
  };
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const g = guideBySlug(slug);
  if (!g) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <article className="mx-auto w-full max-w-[44rem] px-5 py-12 sm:px-6 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-fg2">
            <Link href="/guides" className="hover:text-fg hover:underline">
              Guides
            </Link>
          </nav>
          <h1 className="headline mt-6 text-[clamp(2.25rem,5vw,3.5rem)]">{g.title}</h1>
          <p className="mt-5 text-[1.3125rem] leading-snug tracking-[-0.01em]">{g.summary}</p>

          <div className="mt-14">
            <DocSections sections={g.sections} />
          </div>

          <section aria-labelledby="checklist" className="card mt-16 p-7">
            <h2 id="checklist" className="text-[1.5rem] font-semibold tracking-[-0.02em]">
              Checklist
            </h2>
            <ul className="mt-5 space-y-3">
              {g.checklist.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-fg2" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/roast" className="btn-primary">
              Roast my page
            </Link>
            <Link href="/guides" className="link-more">
              All guides
              <ChevronRight className="size-4" aria-hidden />
            </Link>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
