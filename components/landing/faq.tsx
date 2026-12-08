import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FaqList } from "@/components/faq-list";
import { homeFaq } from "@/lib/faq";

/** Bosh sahifadagi qisqa FAQ: 6 ta savol, qolgani /faq sahifasida. */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto w-full max-w-[64rem] px-5 py-28 sm:px-6 md:py-40">
      <h2 id="faq-title" className="headline text-[clamp(2.25rem,5vw,3.75rem)]">
        Questions, answered.
      </h2>
      <div className="mt-12 md:mt-16">
        <FaqList items={homeFaq()} />
      </div>
      <Link href="/faq" className="link-more mt-6 text-[1.0625rem]">
        All questions
        <ChevronRight className="size-4" aria-hidden />
      </Link>
    </section>
  );
}
