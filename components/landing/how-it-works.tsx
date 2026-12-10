"use client";

import Link from "next/link";
import { useRef } from "react";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { useScrollProgress } from "@/lib/use-scroll-progress";

/**
 * Bosh sahifadagi 3 qadam. Keng ekranda (md+) va harakat ruxsat etilganda: sticky sahna, scroll qadamni almashtiradi
 * (data-step atributi, React qayta render qilinmaydi). Aks holda (mobil, reduced motion, JS yo'q): oddiy ro'yxat.
 * Matn har doim DOM'da va tartibda turadi; o'ng tomondagi rasm bezak (aria-hidden).
 */
export function HowItWorks({ modelName }: { modelName: string }) {
  const STEPS = [
    { title: "Paste", text: "Enter the address of any public page." },
    { title: "Read", text: `${modelName} looks at a screenshot and reads the copy, the way a first-time visitor would.` },
    { title: "Fix", text: "You get a score out of 10 and the three problems to fix first." },
  ];
  const ref = useRef<HTMLElement>(null);

  useScrollProgress(
    ref,
    (p) => {
      const el = ref.current;
      if (!el) return;
      el.style.setProperty("--p", p.toFixed(4));
      el.dataset.step = String(Math.min(2, Math.floor(p * 3)));
    },
    "pin",
  );

  return (
    <section ref={ref} id="how" aria-labelledby="how-title" data-step="0" className="steps">
      <div className="steps-stage">
        <div className="mx-auto w-full max-w-[80rem] px-5 py-24 sm:px-6 lg:px-10 md:py-0">
          <div className="grid items-center gap-14 md:grid-cols-[1fr_1.1fr] md:gap-16 lg:gap-24">
            <div>
              <Reveal>
                <p className="text-[1.0625rem] font-medium text-fg2">How it works</p>
                <h2 id="how-title" className="headline mt-3 text-[clamp(2.5rem,5.6vw,4.75rem)]">
                  Paste. Read. Fix.
                </h2>
              </Reveal>
              <ol className="relative mt-12 space-y-9 md:mt-14 md:space-y-10 md:pl-8">
                <span aria-hidden className="absolute top-1 bottom-1 left-0 hidden w-px bg-line md:block" />
                <span aria-hidden className="steps-line absolute top-1 bottom-1 left-0 hidden w-px bg-fg md:block" />
                {STEPS.map((s, i) => (
                  <Reveal as="li" key={s.title} delay={i * 80} className={`step-item step-${i}`}>
                    <p className="text-[0.9375rem] font-medium text-fg2 tabular-nums">0{i + 1}</p>
                    <h3 className="mt-1 text-[clamp(1.75rem,3vw,2.5rem)] tracking-[-0.03em]">{s.title}</h3>
                    <p className="mt-2 max-w-md text-[1.0625rem] text-fg2">{s.text}</p>
                  </Reveal>
                ))}
              </ol>
              <Link href="/how-it-works" className="link-more mt-8 text-[1.0625rem] md:ml-8">
                How a roast works
                <ChevronRight className="size-4" aria-hidden />
              </Link>
            </div>
            <Visual />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Bezak: har qadam uchun bitta sahna. Hammasi o'zimizning shakllar: soxta raqam, logotip yoki iqtibos yo'q. */
function Visual() {
  return (
    <div aria-hidden className="steps-visual card relative aspect-[5/4] overflow-hidden p-8 lg:p-10">
      {/* 1: manzil */}
      <div className="vis-layer vis-0 absolute inset-0 flex items-center justify-center p-8 lg:p-12">
        <div className="flex w-full max-w-md items-center gap-2 rounded-full bg-bg3 p-1.5">
          <span className="min-w-0 flex-1 truncate pl-4 text-[1.0625rem] text-fg2">
            https://<span className="text-fg">yourstartup.com</span>
          </span>
          <span className="rounded-full bg-fg px-5 py-2.5 text-[0.9375rem] font-medium text-bg">Roast it</span>
        </div>
      </div>
      {/* 2: sahifani o'qish */}
      <div className="vis-layer vis-1 absolute inset-0 p-8 lg:p-10">
        <Wireframe>
          <span className="scan absolute inset-x-0 top-0 h-0.5 bg-fg" />
        </Wireframe>
      </div>
      {/* 3: belgilangan muammolar (namuna hisobotdagi uch nuqta) */}
      <div className="vis-layer vis-2 absolute inset-0 p-8 lg:p-10">
        <Wireframe>
          <Pin k={0} className="top-[14%] left-[8%] h-[16%] w-[46%]" label="1" />
          <Pin k={1} className="top-[56%] left-[8%] h-[13%] w-[40%]" label="2" />
          <Pin k={2} className="top-[78%] left-[8%] h-[13%] w-[62%]" label="3" />
        </Wireframe>
      </div>
    </div>
  );
}

function Wireframe({ children }: { children?: React.ReactNode }) {
  return (
    <div className="relative h-full overflow-hidden rounded-2xl bg-bg3 p-6">
      <span className="block h-3 w-1/2 rounded-full bg-line" />
      <span className="mt-3 block h-3 w-1/3 rounded-full bg-line/60" />
      <span className="mt-8 block h-8 w-4/5 rounded-xl bg-line" />
      <div className="mt-6 flex gap-3">
        <span className="h-9 w-24 rounded-full bg-line" />
        <span className="h-9 w-24 rounded-full bg-line/60" />
      </div>
      <span className="mt-8 block h-3 w-2/3 rounded-full bg-line/60" />
      <span className="mt-3 block h-3 w-1/2 rounded-full bg-line/60" />
      {children}
    </div>
  );
}

function Pin({ k, className, label }: { k: number; className: string; label: string }) {
  return (
    <span
      className={`pin absolute rounded-2xl border-2 border-accent ${className}`}
      style={{ "--k": k } as React.CSSProperties}
    >
      <span className="absolute -top-3 -right-3 flex size-6 items-center justify-center rounded-full border-2 border-accent bg-bg text-[0.75rem] font-semibold text-accent-text">
        {label}
      </span>
    </span>
  );
}
