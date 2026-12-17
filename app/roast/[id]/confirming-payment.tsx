"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { waitForUnlock } from "@/lib/wait-for-unlock";

/**
 * To'lovdan qaytgach webhook kelguncha kutadi: GET /api/roast/<id> paid_solution qaytarsa sahifani yangilaydi.
 * Taxminan bir daqiqadan keyin ham kelmasa, sahifani qayta yuklashni so'raydi.
 */
export function ConfirmingPayment({ roastId }: { roastId: string }) {
  const router = useRouter();
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function check() {
      const response = await fetch(`/api/roast/${roastId}`, { cache: "no-store", signal: controller.signal });
      if (!response.ok) return false;
      const roast: { paid_solution?: unknown } = await response.json();
      return roast.paid_solution != null;
    }

    waitForUnlock(check, { signal: controller.signal }).then((result) => {
      if (result === "unlocked") router.refresh();
      if (result === "timeout") setTimedOut(true);
    });

    return () => controller.abort();
  }, [roastId, router]);

  if (timedOut) {
    return (
      <div role="status" className="mt-4 rounded-2xl bg-bg2 p-4">
        <p className="text-[0.9375rem] font-medium">This is taking longer than usual</p>
        <p className="mt-1 text-[0.9375rem] text-fg2">Refresh this page in a minute.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-fg2 bg-bg px-4 text-[0.9375rem] font-medium text-fg transition-colors hover:bg-bg2 sm:w-auto"
        >
          Refresh
        </button>
      </div>
    );
  }

  return (
    <div role="status" className="mt-4 rounded-2xl bg-bg2 p-4">
      <p className="text-[0.9375rem] font-medium">Confirming your payment…</p>
      <p className="mt-1 text-[0.9375rem] text-fg2">
        This usually takes a few seconds. The full fix opens here on its own.
      </p>
    </div>
  );
}
