"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

/** Roast egasini Polar'ning to'lov sahifasiga olib boradi (o'sha tabda). */
export function UnlockButton({ roastId }: { roastId: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  // Polar sahifasida "Orqaga" bosilsa brauzer bu sahifani keshdan tiklaydi: tugma "Opening checkout…" da qolmasin.
  useEffect(() => {
    function onPageShow(event: PageTransitionEvent) {
      if (event.persisted) setPending(false);
    }
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  async function unlock() {
    setPending(true);
    setError("");
    try {
      const response = await fetch(`/api/roast/${roastId}/checkout`, { method: "POST" });
      const body: { url?: string; error?: string } = await response.json().catch(() => ({}));

      if (response.ok && body.url) {
        window.location.assign(body.url);
        return;
      }
      if (response.status === 409) {
        router.refresh();
        return;
      }
      setError(body.error ?? "Couldn't open the checkout. Try again.");
    } catch {
      setError("Couldn't open the checkout. Try again.");
    }
    setPending(false);
  }

  return (
    <div>
      <button type="button" onClick={unlock} disabled={pending} className="btn-primary w-full sm:w-auto">
        {pending ? "Opening checkout…" : "Unlock for $5"}
      </button>
      {error && (
        <p role="alert" className="mt-3 text-[0.9375rem] text-accent-text wrap-anywhere">
          {error}
        </p>
      )}
    </div>
  );
}
