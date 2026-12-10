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
      className="mx-auto w-full max-w-[80rem] px-5 pb-24 sm:px-6 lg:px-10 md:pb-36"
    >
      <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16 lg:gap-24">
        <Reveal>
          <p className="text-[1.0625rem] font-medium text-fg2">Questions</p>
          <h2 id="faq-title" className="headline mt-3 text-[clamp(2.5rem,5.6vw,4.75rem)]">
            Questions, answered.
          </h2>
          <Link href="/faq" className="link-more mt-4 text-[1.0625rem]">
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
