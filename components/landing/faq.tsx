import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FaqList } from "@/components/faq-list";
import { Reveal } from "@/components/reveal";
import { homeFaq } from "@/lib/faq";

/** Bosh sahifadagi qisqa FAQ: 3 ta savol, qolgani /faq sahifasida. */
export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mx-auto w-full max-w-[80rem] px-5 pb-16 sm:px-6 md:pb-24 lg:px-10"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-12">
        <Reveal>
          <p className="text-sm font-medium text-fg2">Questions</p>
          <h2 id="faq-title" className="headline mt-3 text-3xl md:text-4xl lg:text-5xl">
            Questions, answered.
          </h2>
          <Link href="/faq" className="link-more mt-4 text-base">
            All questions
            <ChevronRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
        <Reveal delay={120}>
          <FaqList items={homeFaq().slice(0, 3)} />
        </Reveal>
      </div>
    </section>
  );
}
