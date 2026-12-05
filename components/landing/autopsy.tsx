"use client";

import { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "@/lib/use-scroll-progress";

const STEPS = [
  { tag: "Paste", text: "Paste any public URL. We take a real screenshot and pull the copy." },
  { tag: "Read", text: "It reads your headline the way a stranger does: in about three seconds." },
  { tag: "Count", text: "It counts everything that fights for the same click." },
  { tag: "Score", text: "It looks for proof, finds none, and scores you out of 10. No curve." },
  { tag: "Fix", text: "The $5 blueprint rewrites your hero and lists 7 fixes with the exact copy." },
];
const SCORES: (number | null)[] = [null, 6.8, 4.9, 3.2, 3.2];
const LAST = STEPS.length - 1;

/**
 * Qizil ruchka bilan chiziladigan erkin shakl. `on` bo'lganda chiziladi.
 * non-scaling-stroke bilan pathLength Chrome'da uzuq chiziq beradi, shuning uchun
 * chiziq uzunligi ekran piksellarida o'lchanadi va dash shu uzunlikka teng qilinadi.
 */
function Scribble({ on, d, className, view = "0 0 100 100" }: { on: boolean; d: string; className: string; view?: string }) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const svg = path?.ownerSVGElement;
    if (!path || !svg) return;
    const [, , vw, vh] = view.split(" ").map(Number);
    function measure() {
      if (!path || !svg) return;
      const sx = svg.clientWidth / vw;
      const sy = svg.clientHeight / vh;
      const total = path.getTotalLength();
      let len = 0;
      let prev = path.getPointAtLength(0);
      for (let i = 1; i <= 48; i++) {
        const pt = path.getPointAtLength((total * i) / 48);
        len += Math.hypot((pt.x - prev.x) * sx, (pt.y - prev.y) * sy);
        prev = pt;
      }
      const l = Math.ceil(len + 4);
      path.style.strokeDasharray = `${l}`;
      path.style.setProperty("--len", `${l}`);
    }
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(svg);
    return () => ro.disconnect();
  }, [view]);

  return (
    <svg
      aria-hidden
      viewBox={view}
      preserveAspectRatio="none"
      fill="none"
      className={`pointer-events-none absolute overflow-visible ${className}`}
    >
      <path
        ref={pathRef}
        d={d}
        stroke="var(--color-brand)"
        strokeWidth="3"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="transition-[stroke-dashoffset] duration-700 ease-out [stroke-dasharray:2000]"
        style={{ strokeDashoffset: on ? 0 : "var(--len, 2000)" }}
      />
    </svg>
  );
}

function Note({ on, children, className }: { on: boolean; children: React.ReactNode; className: string }) {
  return (
    <span
      aria-hidden
      className={`hand absolute z-10 text-[3.6cqw] whitespace-nowrap transition-[opacity,transform] duration-300 ${
        on ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
      } ${className}`}
    >
      {children}
    </span>
  );
}

const fmt = (v: number | null) => (v === null ? "—" : v.toFixed(1));

/** Ball raqami DOM'ga to'g'ridan-to'g'ri yoziladi: har kadrda React qayta render qilmaydi. */
function ScoreReadout({ step }: { step: number }) {
  const target = SCORES[step];
  const numRef = useRef<HTMLParagraphElement>(null);
  const current = useRef<number | null>(target);
  const [initial] = useState(() => fmt(target));

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;
    const from = current.current ?? 10;
    if (target === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      current.current = target;
      el.textContent = fmt(target);
      return;
    }
    const to = target;
    let frame = 0;
    const start = performance.now();
    function tick(now: number) {
      const k = Math.min(1, (now - start) / 600);
      const v = from + (to - from) * (1 - (1 - k) ** 3);
      current.current = v;
      if (el) el.textContent = fmt(v);
      if (k < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return (
    <div className="flex items-end gap-4">
      <p ref={numRef} className="display text-6xl text-brand tabular-nums sm:text-7xl xl:text-8xl" aria-hidden>
        {initial}
      </p>
      <p className="pb-1 font-mono text-xs text-paper/70 sm:text-sm">
        / 10
        <br />
        {step >= 3 ? "Generic and forgettable" : step === 0 ? "waiting for a URL" : "scoring…"}
      </p>
    </div>
  );
}

/**
 * "Autopsiya": baland bo'lim ichida yopishgan sahna. Scroll qilinganda o'ylab topilgan
 * acmeflow.example sahifasi qizil ruchka bilan belgilanadi, ball tushadi, oxirida tuzatiladi.
 * JS bo'lmasa to'liq belgilangan holat ko'rinadi.
 */
export function Autopsy() {
  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(3);

  useScrollProgress(sectionRef, (p) => {
    barRef.current?.style.setProperty("transform", `scaleX(${p})`);
    setStep(Math.min(LAST, Math.floor(p * STEPS.length * 1.02)));
  });

  const fixed = step === LAST;
  const on = (n: number) => step >= n && !fixed;

  return (
    <section
      id="how"
      ref={sectionRef}
      aria-labelledby="how-title"
      className="relative h-[420vh] border-b-2 border-ink bg-ink text-paper"
    >
      <div className="grid-paper sticky top-16 flex h-[calc(100svh-4rem)] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[90rem] gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-4">
            <p className="kicker text-paper/70">How it works · a sample roast of a made-up site</p>
            <h2 id="how-title" className="display mt-3 text-4xl sm:text-5xl xl:text-6xl">
              Watch a roast happen
            </h2>

            <ol className="mt-6 hidden space-y-1 lg:block">
              {STEPS.map((s, i) => (
                <li
                  key={s.tag}
                  aria-current={i === step ? "step" : undefined}
                  className={`border-l-4 py-2 pl-4 transition-colors duration-300 ${
                    i === step ? "border-brand text-paper" : i < step ? "border-paper/30 text-paper/50" : "border-paper/15 text-paper/40"
                  }`}
                >
                  <p className="font-mono text-xs">
                    0{i + 1} · {s.tag}
                  </p>
                  <p className={`mt-1 text-sm leading-snug ${i === step ? "block" : "hidden"}`}>{s.text}</p>
                </li>
              ))}
            </ol>

            {/* Kichik ekranda faqat joriy qadam. */}
            <p className="mt-4 min-h-[3.5rem] text-sm leading-snug lg:hidden" aria-live="polite">
              <span className="font-mono text-xs text-brand">
                0{step + 1} · {STEPS[step].tag}
              </span>
              <br />
              {STEPS[step].text}
            </p>

            <div className="mt-6 hidden lg:block">
              <ScoreReadout step={step} />
            </div>
            <span aria-hidden className="mt-6 block h-1 w-full bg-paper/15">
              <span ref={barRef} className="block h-full origin-left bg-brand" style={{ transform: "scaleX(0)" }} />
            </span>
          </div>

          {/* Brauzer ichidagi o'ylab topilgan sahifa. */}
          <div className="lg:col-span-8">
            <div className="border-2 border-paper bg-paper text-ink shadow-[8px_8px_0_var(--color-brand)]">
              <div className="flex items-center gap-2 border-b-2 border-ink px-3 py-2">
                <span className="size-2.5 rounded-full border-2 border-ink" />
                <span className="size-2.5 rounded-full border-2 border-ink" />
                <span className="size-2.5 rounded-full border-2 border-ink" />
                <span className="ml-2 flex-1 truncate border-2 border-ink bg-card2 px-2 py-0.5 font-mono text-xs">
                  acmeflow.example
                </span>
                <span className="font-mono text-xs lg:hidden">
                  {SCORES[step] === null ? "—" : `${SCORES[step]!.toFixed(1)}/10`}
                </span>
              </div>

              <div className="@container relative aspect-[16/10.5] overflow-hidden bg-white px-[5cqw] pt-[3cqw] font-sans text-[#1f2430]">
                <div className="flex items-center justify-between">
                  <span className="text-[2.4cqw] font-bold">Acmeflow</span>
                  <span aria-hidden className="flex items-center gap-[1.6cqw]">
                    <span className="h-[0.8cqw] w-[6cqw] rounded-full bg-[#1f2430]/15" />
                    <span className="h-[0.8cqw] w-[6cqw] rounded-full bg-[#1f2430]/15" />
                    <span className="h-[0.8cqw] w-[6cqw] rounded-full bg-[#1f2430]/15" />
                    <span className="rounded-md bg-[#3b6fd8] px-[1.6cqw] py-[0.8cqw] text-[1.5cqw] font-semibold text-white">
                      Sign up
                    </span>
                  </span>
                </div>

                {/* Sarlavha */}
                <div className="relative mx-auto mt-[6cqw] w-fit max-w-[80%] text-center">
                  <p className="text-[4.6cqw] leading-[1.1] font-bold tracking-tight">
                    {fixed ? "Close your books in 2 days, not 10" : "Revolutionizing the future of work"}
                  </p>
                  <Scribble
                    on={on(1)}
                    className="-inset-x-[4cqw] -inset-y-[2cqw] h-[calc(100%+4cqw)] w-[calc(100%+8cqw)]"
                    d="M6 52C4 22 30 6 58 6c30 0 40 18 36 40-4 24-30 46-58 46C14 92 8 74 6 52Z"
                  />
                  <Note on={on(1)} className="-top-[5.5cqw] -right-[8cqw] rotate-3">
                    Says nothing. What do you sell?
                  </Note>
                  <Note on={fixed} className="-left-[8cqw] -top-[4cqw] -rotate-6">
                    ✓ clear in 3 seconds
                  </Note>
                </div>

                <p className="mx-auto mt-[3.5cqw] max-w-[70%] text-center text-[1.9cqw] text-[#1f2430]/70">
                  {fixed
                    ? "Acmeflow matches every invoice to its payment, so month-end takes an afternoon."
                    : "The all-in-one platform for seamless, AI-powered synergy across your teams."}
                </p>

                {/* Tugmalar */}
                <div className="relative mx-auto mt-[4cqw] flex w-fit items-center gap-[1.6cqw]">
                  {fixed ? (
                    <span className="rounded-md bg-[#3b6fd8] px-[3cqw] py-[1.4cqw] text-[1.8cqw] font-semibold text-white">
                      Start a free trial
                    </span>
                  ) : (
                    <>
                      <span className="relative rounded-md border border-[#1f2430]/30 px-[2cqw] py-[1.2cqw] text-[1.6cqw] font-semibold">
                        Learn more
                        <Scribble on={on(2)} className="inset-0 size-full" d="M2 70 98 30" />
                      </span>
                      <span className="rounded-md bg-[#3b6fd8] px-[2cqw] py-[1.2cqw] text-[1.6cqw] font-semibold text-white">
                        Get started
                      </span>
                      <span className="relative rounded-md border border-[#1f2430]/30 px-[2cqw] py-[1.2cqw] text-[1.6cqw] font-semibold">
                        Watch demo
                        <Scribble on={on(2)} className="inset-0 size-full" d="M2 30 98 70" />
                      </span>
                    </>
                  )}
                  <Note on={on(2)} className="top-[0.6cqw] right-full mr-[2cqw] -rotate-3">
                    Pick one →
                  </Note>
                  <Note on={on(2)} className="top-[0.6cqw] left-full ml-[2cqw] rotate-2">
                    ← three CTAs?
                  </Note>
                  <Note on={fixed} className="top-[0.6cqw] left-full ml-[2cqw] rotate-2">
                    ← one job
                  </Note>
                </div>

                {/* Ishonch qatori */}
                <div className="relative mt-[5cqw] grid grid-cols-4 gap-[2cqw]">
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} aria-hidden className="h-[6cqw] rounded-md bg-[#1f2430]/[0.06]" />
                  ))}
                  <Scribble
                    on={on(3)}
                    className="-inset-[1.5cqw] h-[calc(100%+3cqw)] w-[calc(100%+3cqw)]"
                    view="0 0 100 40"
                    d="M3 6 97 4 96 36 4 35 3 8"
                  />
                  <Note on={on(3)} className="-top-[5cqw] right-0 -rotate-2">
                    Zero proof. Who uses this?
                  </Note>
                  <Note on={fixed} className="-top-[5cqw] left-0 -rotate-2">
                    → add 3 real customer logos here
                  </Note>
                </div>

                {/* Xususiyatlar qatori: hamma joyda bir xil uchta karta */}
                <div aria-hidden className="mt-[4cqw] grid grid-cols-3 gap-[2cqw]">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="flex flex-col gap-[1cqw] rounded-md border border-[#1f2430]/10 p-[1.6cqw]">
                      <span className="size-[3cqw] rounded bg-[#3b6fd8]/20" />
                      <span className="h-[0.9cqw] w-3/4 rounded-full bg-[#1f2430]/20" />
                      <span className="h-[0.7cqw] w-full rounded-full bg-[#1f2430]/10" />
                      <span className="h-[0.7cqw] w-2/3 rounded-full bg-[#1f2430]/10" />
                    </span>
                  ))}
                </div>

                {/* Muhr: ball */}
                <div
                  aria-hidden
                  className={`absolute right-[3cqw] bottom-[3cqw] flex size-[16cqw] rotate-[-10deg] flex-col items-center justify-center rounded-full border-[0.5cqw] border-brand text-brand transition-[opacity,transform] duration-300 ${
                    step >= 3 ? "scale-100 opacity-100" : "scale-150 opacity-0"
                  }`}
                >
                  <span className="display text-[4.4cqw]">{fixed ? "Fixed" : "3.2"}</span>
                  <span className="font-mono text-[1.3cqw] font-bold">{fixed ? "with the blueprint" : "out of 10"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
