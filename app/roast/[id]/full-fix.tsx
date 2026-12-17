import Link from "next/link";
import { Check, ChevronRight, Lock } from "lucide-react";
import type { PaywallState } from "@/lib/paywall";
import type { PaidSolution } from "@/lib/types";
import { ConfirmingPayment } from "./confirming-payment";
import { UnlockButton } from "./unlock-button";
import { UnlockedFix } from "./unlocked-fix";

const LOCKED = ["Rewritten hero", "3 value props", "7 fixes"];

type Props = {
  state: PaywallState;
  roastId: string;
  /** Faqat "unlocked" holatida ishlatiladi; boshqa holatlarda matni sahifaga umuman chiqmaydi. */
  solution: PaidSolution | null;
};

function LockedTitles() {
  return (
    <ul className="mt-4 grid gap-4 sm:grid-cols-3">
      {LOCKED.map((title) => (
        <li key={title}>
          <p className="text-[0.9375rem] font-medium">{title}</p>
          <span aria-hidden className="mt-3 block h-2 w-11/12 rounded-full bg-line" />
          <span aria-hidden className="mt-2 hidden h-2 sm:block w-3/4 rounded-full bg-line" />
          <span aria-hidden className="mt-2 hidden h-2 sm:block w-5/6 rounded-full bg-line" />
        </li>
      ))}
    </ul>
  );
}

/**
 * Hisobotdagi "The full fix" qismi. Holatni paywallState() tanlaydi; pullik matn faqat
 * "unlocked" holatida va solution bo'lganda render qilinadi.
 */
export function FullFix({ state, roastId, solution }: Props) {
  if (state === "unlocked" && solution) {
    return (
      <section aria-labelledby="full-fix-title" className="mt-4 rounded-[1.25rem] bg-bg3 p-4 lg:p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2 id="full-fix-title" className="text-xl font-semibold tracking-[-0.02em]">
            The full fix
          </h2>
          <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-0.5 text-sm font-medium text-fg2">
            <Check aria-hidden className="size-3.5" /> Unlocked
          </span>
        </div>
        <UnlockedFix solution={solution} />
      </section>
    );
  }

  return (
    <section aria-labelledby="full-fix-title" className="mt-4 rounded-[1.25rem] bg-bg3 p-4 lg:p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <h2 id="full-fix-title" className="flex flex-wrap items-center gap-2 text-xl font-semibold tracking-[-0.02em]">
          <Lock className="size-4 shrink-0" aria-hidden />
          The full fix
          {(state === "coming-soon" || state === "unlocked") && (
            <span className="ml-1 rounded-full border border-line px-2.5 py-0.5 text-sm font-medium tracking-normal text-fg2">
              Coming soon
            </span>
          )}
        </h2>
        {(state === "coming-soon" || state === "unlocked") && (
          <Link href="/pricing" className="link-more">
            See what it includes
            <ChevronRight className="size-4" aria-hidden />
          </Link>
        )}
      </div>

      {state === "confirming" ? (
        <ConfirmingPayment roastId={roastId} />
      ) : (
        <LockedTitles />
      )}

      {state === "unlock" && (
        <div className="mt-5 border-t border-line pt-5">
          <UnlockButton roastId={roastId} />
          <p className="mt-3 text-sm leading-5 text-fg2">
            One-time payment. Full refund within 14 days. Checkout by Polar.
          </p>
        </div>
      )}
      {state === "not-owner" && (
        <p className="mt-6 text-sm leading-5 text-fg2">Only the person who ran this roast can unlock the full fix.</p>
      )}
      {state === "signed-out" && (
        <p className="mt-6 text-sm leading-5 text-fg2">
          Ran this roast? Sign in to unlock the full fix.{" "}
          <Link
            href={{ pathname: "/login", query: { next: `/roast/${roastId}` } }}
            className="font-medium text-link underline underline-offset-4"
          >
            Sign in
          </Link>
        </p>
      )}
    </section>
  );
}
