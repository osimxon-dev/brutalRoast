"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { PeekBlock } from "@/components/landing/peek-block";
import { useScrollProgress } from "@/lib/use-scroll-progress";

const FREE = ["Score out of 10", "Savage summary", "3 roasted problems"];
const PAID = [
  "Everything in the roast",
  "Rewritten hero: headline, subheadline, CTA",
  "3 ready-to-use value propositions",
  "7 fixes with the exact copy to paste",
];

function Lines({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((t) => (
        <li key={t} className="flex items-baseline gap-2">
          <span>{t}</span>
          <span aria-hidden className="min-w-4 flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-ink/40" />
          <span aria-hidden className="hand text-2xl leading-none">
            ✓
          </span>
        </li>
      ))}
    </ul>
  );
}

function Barcode() {
  const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 3, 1, 2, 4, 1, 2, 1, 1, 3, 2, 1, 4, 1, 2, 3, 1, 1, 2];
  return (
    <span aria-hidden className="flex h-10 items-stretch gap-[2px]">
      {bars.map((w, i) => (
        <span key={i} className={i % 2 ? "bg-transparent" : "bg-ink"} style={{ width: `${w * 2}px` }} />
      ))}
    </span>
  );
}

/**
 * Ikki chek printer tirqishidan chiqadi: bo'lim ekranga kirganda scroll bilan pastga "chop etiladi".
 * JS bo'lmasa yoki harakat kamaytirilgan bo'lsa cheklar to'liq ko'rinadi.
 */
export function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const receiptsRef = useRef<(HTMLDivElement | null)[]>([]);

  useScrollProgress(
    sectionRef,
    (p) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (p <= 0 || p >= 1) return;
      const vh = window.innerHeight;
      receiptsRef.current.forEach((cell) => {
        const paper = cell?.firstElementChild as HTMLElement | null;
        if (!cell || !paper) return;
        // Har chek o'z katagi ekranga kirganda chop etila boshlaydi, ekranning ~55% idan keyin to'liq chiqadi.
        const top = cell.getBoundingClientRect().top;
        const k = Math.min(1, Math.max(0, (vh - top - 40) / (vh * 0.55)));
        const eased = 1 - (1 - k) ** 2;
        paper.style.transform = `translate3d(0, ${-(1 - eased) * 100}%, 0)`;
      });
    },
    "pass",
  );

  return (
    <section
      id="pricing"
      ref={sectionRef}
      aria-labelledby="pricing-title"
      className="grid-paper border-b-2 border-ink bg-ink text-paper"
    >
      <div className="mx-auto w-full max-w-[90rem] px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker text-paper/70">Pricing · one payment per roast · no subscription</p>
            <h2 id="pricing-title" className="display mt-3 text-4xl sm:text-6xl xl:text-7xl">
              Pay only to fix it
            </h2>
          </div>
          <p className="hand -rotate-2 text-3xl">the roast is free. the fix is $5.</p>
        </div>

        {/* Printer tirqishi */}
        <div aria-hidden className="mt-12 h-4 border-2 border-paper/60 bg-black shadow-[inset_0_6px_8px_rgb(0_0_0/0.8)]" />
        <div className="-mt-2 grid gap-8 overflow-hidden px-3 pb-6 md:grid-cols-2 md:gap-10 md:px-8">
          {[0, 1].map((i) => (
            <div
              key={i}
              ref={(el) => {
                receiptsRef.current[i] = el;
              }}
            >
              <div className="receipt-edge bg-paper will-change-transform px-6 pt-8 pb-12 font-mono text-sm text-ink sm:px-8">
                <div className="flex items-center justify-between border-b-2 border-dashed border-ink pb-4">
                  <span className="font-bold">BRUTALROAST AI</span>
                  <span>#{i === 0 ? "001" : "002"}</span>
                </div>
                <h3 className="display-tight mt-6 text-3xl">{i === 0 ? "The roast" : "The fix blueprint"}</h3>
                <div className="mt-6">
                  <Lines items={i === 0 ? FREE : PAID} />
                </div>
                <div className="mt-6 flex items-end justify-between border-t-2 border-dashed border-ink pt-4">
                  <span className="font-bold">TOTAL</span>
                  <span className="display text-5xl">{i === 0 ? "$0" : "$5"}</span>
                </div>
                <p className="mt-1 text-right text-xs text-fg2">
                  {i === 0 ? "Free account required" : "Per roast, one-time"}
                </p>
                {i === 0 ? (
                  <Link href="/roast" className="btn-ink mt-8 w-full font-sans">
                    Start with the free roast
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                ) : (
                  <PeekBlock />
                )}
                <div className="mt-8 flex items-center justify-between gap-4">
                  <Barcode />
                  <span className="text-xs">THANK YOU. PROBABLY.</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
