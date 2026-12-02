"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, LockKeyhole, ShieldCheck } from "lucide-react";
import type { PaidSolution, RoastPublic } from "@/lib/types";
import { UnlockedBlueprint } from "./unlocked-blueprint";

const previewSections = [
  { title: "Rewritten hero", preview: "A headline that makes the offer clear at a glance." },
  { title: "3 value propositions", preview: "Specific reasons for the right customers to care." },
  { title: "7 exact fixes", preview: "Changes you can make to this landing page today." },
];

const checkoutClass = "min-h-12 items-center justify-center gap-2 rounded-lg bg-brand px-4 py-3 text-sm font-bold text-background hover:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand";

type Props = {
  roastId: string;
  initialSolution: PaidSolution | null;
  checkoutUrl: string | null;
};

export function Blueprint({ roastId, initialSolution, checkoutUrl }: Props) {
  const [confirmedSolution, setConfirmedSolution] = useState<PaidSolution | null>(null);
  const [checkRun, setCheckRun] = useState(0);
  const [checking, setChecking] = useState(false);
  const solution = initialSolution ?? confirmedSolution;

  function checkPayment() {
    setChecking(true);
    setCheckRun((run) => run + 1);
  }

  useEffect(() => {
    if (!checkRun || solution) return;

    const controller = new AbortController();
    let inFlight = false;

    async function refreshPayment() {
      if (inFlight || document.hidden || controller.signal.aborted) return;

      inFlight = true;
      try {
        const response = await fetch("/api/roast/" + roastId, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) return;

        const report = (await response.json()) as Pick<RoastPublic, "is_paid" | "paid_solution">;
        if (!controller.signal.aborted && report.is_paid && report.paid_solution) {
          setConfirmedSolution(report.paid_solution);
        }
      } catch {
        // A dropped connection can be retried until the check times out.
      } finally {
        inFlight = false;
      }
    }

    const interval = window.setInterval(refreshPayment, 3000);
    const timeout = window.setTimeout(() => {
      window.clearInterval(interval);
      setChecking(false);
    }, 120_000);
    window.addEventListener("focus", refreshPayment);
    document.addEventListener("visibilitychange", refreshPayment);
    void refreshPayment();

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
      window.removeEventListener("focus", refreshPayment);
      document.removeEventListener("visibilitychange", refreshPayment);
      controller.abort();
    };
  }, [checkRun, roastId, solution]);

  if (solution) {
    return <UnlockedBlueprint solution={solution} justUnlocked={checkRun > 0} />;
  }

  return (
    <section aria-labelledby="blueprint-title" className="mt-12 pb-20 sm:pb-0">
      <div className="rounded-2xl border border-brand/30 bg-linear-to-br from-brand/10 to-surface p-5 sm:p-8">
        <div className="flex items-center gap-2 font-semibold text-brand">
          <LockKeyhole aria-hidden="true" className="size-4" />
          Full Fix Blueprint
        </div>
        <h2 id="blueprint-title" className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
          Stop losing conversions.
        </h2>
        <p className="mt-2 max-w-lg text-sm text-muted-foreground">
          Get ready-to-use copy and specific changes for your landing page.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {previewSections.map(({ title, preview }) => (
            <div key={title} className="rounded-xl border border-border bg-background p-4">
              <h3 className="text-sm font-semibold">{title}</h3>
              <p aria-hidden="true" className="mt-2 text-sm text-muted-foreground blur-md select-none">
                {preview}
              </p>
            </div>
          ))}
        </div>

        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <Check aria-hidden="true" className="size-4 text-brand" /> Tailored to this page
          </li>
          <li className="flex items-center gap-2">
            <Check aria-hidden="true" className="size-4 text-brand" /> One-time payment
          </li>
          <li className="flex items-center gap-2">
            <ShieldCheck aria-hidden="true" className="size-4 text-brand" /> Checkout by Lemon Squeezy
          </li>
        </ul>

        {checkoutUrl ? (
          <>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={checkPayment}
                className={checkoutClass + " hidden sm:inline-flex"}
              >
                Unlock Full Fix Blueprint — $5 <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
              <button
                type="button"
                onClick={checkPayment}
                disabled={checking}
                className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-foreground hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand disabled:text-muted-foreground"
              >
                Check payment
              </button>
            </div>
            <p role="status" className="mt-2 text-sm text-muted-foreground">
              {checking
                ? "Waiting for payment confirmation. Return here after checkout."
                : checkRun > 0
                  ? "The report is still locked. If you already paid, check again."
                  : "Checkout opens in a new tab. Your report unlocks here after payment."}
            </p>
            <div className="fixed inset-x-0 bottom-0 z-10 border-t border-border bg-background px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={checkPayment}
                className={checkoutClass + " inline-flex w-full"}
              >
                Unlock Full Fix Blueprint — $5 <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </>
        ) : (
          <p className="mt-6 text-sm text-muted-foreground">Checkout is currently unavailable.</p>
        )}
      </div>
    </section>
  );
}
