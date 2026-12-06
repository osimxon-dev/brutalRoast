"use client";

import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import { Flame, Loader2 } from "lucide-react";
import { buildRoastBody } from "@/lib/roast-request";

const MESSAGES = [
  "Opening your site…",
  "Judging your headline…",
  "Counting the buzzwords…",
  "Looking for social proof…",
  "Sharpening the roast…",
];

type ModelOption = { slug: string; label: string };

/**
 * tone="brand": qizil fon ustida (pastki CTA) tugma qora bo'ladi, aks holda qizil fonda ko'rinmaydi.
 * models: berilsa model tanlovi ko'rinadi (faqat server bergan ruxsat etilgan modellar); berilmasa standart model.
 */
export function RoastForm({ tone = "paper", models }: { tone?: "paper" | "brand"; models?: ModelOption[] }) {
  const router = useRouter();
  // Bitta sahifada forma ikki marta bo'lishi mumkin (hero va pastki CTA): id takrorlanmasin.
  const id = useId();
  const [url, setUrl] = useState("");
  const [model, setModel] = useState(models?.[0]?.slug ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [msgIndex, setMsgIndex] = useState(0);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (!loading) return;
    const rot = setInterval(() => setMsgIndex((i) => (i + 1) % MESSAGES.length), 2500);
    const slowTimer = setTimeout(() => setSlow(true), 12_000);
    return () => {
      clearInterval(rot);
      clearTimeout(slowTimer);
    };
  }, [loading]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    if (!url.trim()) {
      setError("Enter your site address first");
      return;
    }
    setError(null);
    setMsgIndex(0);
    setSlow(false);
    setLoading(true);
    try {
      const res = await fetch("/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildRoastBody(url, models, model)),
      });
      if (res.status === 401) {
        // Sign up majburiy: login qilmagan foydalanuvchi avval kiradi.
        router.push("/login?message=sign_in_to_roast");
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { id?: string; error?: string };
      if (!res.ok || !data.id) throw new Error(data.error ?? "Something went wrong. Please try again.");
      router.push(`/roast/${data.id}`);
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full" noValidate>
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-0">
        <label htmlFor={id} className="sr-only">
          Site address
        </label>
        <div
          className={`flex h-16 min-w-0 flex-1 items-center border-2 border-ink bg-card2 shadow-[6px_6px_0_var(--color-ink)] transition-shadow ${
            tone === "brand" ? "focus-within:shadow-[6px_6px_0_var(--color-paper)]" : "focus-within:shadow-[6px_6px_0_var(--color-brand)]"
          } sm:border-r-0`}
        >
          <span aria-hidden className="hidden pl-4 font-mono text-sm text-fg3 sm:block">
            https://
          </span>
          <input
            id={id}
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="yourstartup.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
            className="h-full min-w-0 flex-1 bg-transparent px-4 font-mono text-lg text-fg placeholder:text-fg3 focus-visible:outline-none disabled:opacity-60 sm:pl-1"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className={`h-16 px-8 text-lg ${tone === "brand" ? "btn-ink" : "btn-red sm:shadow-[6px_6px_0_var(--color-ink)]"}`}
        >
          {loading ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Flame className="size-5" aria-hidden />}
          {loading ? "Roasting" : "Roast it"}
        </button>
      </div>
      {models && models.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <label
            htmlFor={`${id}-model`}
            className={`font-mono text-sm ${tone === "brand" ? "text-paper" : "text-fg2"}`}
          >
            Model
          </label>
          <select
            id={`${id}-model`}
            value={model}
            onChange={(e) => setModel(e.target.value)}
            disabled={loading}
            className="h-11 min-w-0 border-2 border-ink bg-card2 px-3 font-mono text-sm text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60"
          >
            {models.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
      )}
      {loading && (
        <p
          role="status"
          aria-live="polite"
          className={`mt-4 font-mono text-sm ${tone === "brand" ? "text-paper" : "text-fg"}`}
        >
          <span className={tone === "brand" ? "" : "text-brand-deep"}>&gt; </span>
          {slow ? "Still working — good roasts take time…" : MESSAGES[msgIndex]}
          <span
            aria-hidden
            className={`ml-1 inline-block h-4 w-2 translate-y-0.5 animate-[caret_1s_steps(1)_infinite] ${tone === "brand" ? "bg-paper" : "bg-fg"}`}
          />
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-4 inline-block border-2 border-danger bg-card2 px-3 py-2 text-sm font-semibold text-danger"
        >
          {error}
        </p>
      )}
    </form>
  );
}
