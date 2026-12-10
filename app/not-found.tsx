import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Page not found — BrutalRoast",
};

// Umumiy 404: topilmagan har qanday manzil va notFound() (natija sahifasining o'z not-found'i alohida qoladi).
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex flex-1 items-center">
        <div className="mx-auto w-full max-w-[80rem] px-5 py-28 text-center sm:px-6 lg:px-10 md:py-40">
          <p className="headline text-[clamp(3.5rem,9vw,6rem)] text-fg2">404</p>
          <h1 className="headline mt-4 text-[clamp(2.25rem,5vw,3.75rem)]">This page doesn&apos;t exist.</h1>
          <p className="mt-4 text-[1.1875rem] text-fg2">Check the address, or start from the homepage.</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/" className="btn-primary">
              Go home
            </Link>
            <Link href="/roast" className="link-more">
              Roast my page
              <ChevronRight className="size-4" />
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
