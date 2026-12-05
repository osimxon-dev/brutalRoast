"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { checkHeadline } from "@/lib/buzzwords";

const PRESETS = [
  "Revolutionizing the future of work",
  "The AI-powered platform to supercharge your workflow",
  "Close your books in 2 days, not 10",
];

export function HeadlineTest() {
  const id = useId();
  const [text, setText] = useState("The all-in-one platform for seamless, AI-powered synergy");
  const r = checkHeadline(text);
  const filled = Math.round(r.score);

  return (
    <section id="test" aria-labelledby="test-title" className="grid-ink border-b-2 border-ink bg-bg">
      <div className="mx-auto grid min-h-[100svh] w-full max-w-[90rem] content-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="kicker">Try it now · no sign-up</p>
          <h2 id="test-title" className="display mt-3 text-4xl sm:text-5xl xl:text-6xl">
            Test your headline
          </h2>
          <p className="mt-6 max-w-md text-lg text-fg2">
            Type the line at the top of your page. Every empty word gets crossed out as you type.
          </p>
          <p className="mt-4 max-w-md text-sm text-fg3">
            This only checks words. The real roast reads your whole page, screenshot included.
          </p>
          <div className="mt-8 flex flex-col items-start gap-2">
            <p className="font-mono text-xs text-fg2">Or try one of these:</p>
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setText(p)}
                aria-pressed={text === p}
                className="min-h-11 border-2 border-ink bg-card2 px-3 py-2 text-left text-sm font-medium transition-[transform,box-shadow] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_var(--color-ink)] active:translate-0 active:shadow-none aria-pressed:bg-ink aria-pressed:text-paper"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="card-ink">
            <div className="flex items-center justify-between border-b-2 border-ink px-5 py-3">
              <label htmlFor={id} className="font-mono text-xs font-semibold tracking-wide uppercase">
                Your headline
              </label>
              <span className="font-mono text-xs text-fg2">{text.length}/120</span>
            </div>
            <textarea
              id={id}
              value={text}
              maxLength={120}
              rows={2}
              onChange={(e) => setText(e.target.value)}
              spellCheck={false}
              className="display-tight block w-full resize-none bg-transparent px-5 py-4 text-2xl text-fg placeholder:text-fg3 focus-visible:outline-none sm:text-3xl"
              placeholder="Type your headline"
            />

            {/* Belgilangan nusxa: buzzword'lar o'chirilgan, ustiga izoh. */}
            <div className="paper-ruled border-t-2 border-dashed border-ink px-5 pt-10 pb-6 [--margin-x:0.75rem]" aria-hidden>
              <p className="display-tight min-h-[5rem] text-2xl leading-[2.6] break-words sm:text-3xl sm:leading-[2.4]">
                {r.pieces.length === 0 && <span className="text-fg3">Nothing to mark yet.</span>}
                {r.pieces.map((p, i) =>
                  p.note ? (
                    <span key={`${i}-${p.text}`} className="relative inline-block whitespace-nowrap">
                      <span className="text-fg3">{p.text}</span>
                      <span className="enter-strike absolute inset-x-[-2px] top-[52%] h-[3px] -rotate-2 bg-brand" />
                      <span className="hand enter-write absolute -top-[1.05em] left-0 -rotate-3 text-[0.75em] leading-none whitespace-nowrap [--d:150ms]">
                        {p.note}
                      </span>
                    </span>
                  ) : (
                    <span key={`${i}-${p.text}`}>{p.text}</span>
                  ),
                )}
              </p>
            </div>

            <div className="grid gap-4 border-t-2 border-ink bg-ink px-5 py-5 text-paper sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
              <p className="display text-6xl text-brand tabular-nums" aria-hidden>
                {r.words === 0 ? "—" : r.score.toFixed(1)}
              </p>
              <div>
                <p className="font-semibold">{r.verdict}</p>
                <div aria-hidden className="mt-3 grid grid-cols-10 gap-1">
                  {Array.from({ length: 10 }, (_, i) => (
                    <span
                      key={i}
                      className={`h-3 border border-paper/40 transition-colors duration-200 ${i < filled ? (filled <= 4 ? "bg-brand" : "bg-paper") : "bg-transparent"}`}
                    />
                  ))}
                </div>
                <p className="mt-3 font-mono text-xs text-paper/70" role="status" aria-live="polite">
                  {r.words === 0
                    ? "Waiting for a headline."
                    : `${r.buzzwords.length} buzzword${r.buzzwords.length === 1 ? "" : "s"} · ${r.words} words · ${r.hasNumber ? "has a number" : "no number"} · ${r.score.toFixed(1)}/10`}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/roast" className="btn-ink">
              Roast the whole page
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <p className="hand -rotate-2 text-2xl">the AI is meaner than this.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
