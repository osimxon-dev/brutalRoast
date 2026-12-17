"use client";

import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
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
 * models: berilsa model tanlovi ko'rinadi (faqat server bergan ruxsat etilgan modellar); berilmasa standart model.
 */
export function RoastForm({ models }: { models?: ModelOption[] }) {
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
    <form onSubmit={onSubmit} className="w-full text-left" noValidate>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:rounded-full sm:bg-bg2 sm:p-1.5 sm:transition-colors sm:duration-200 sm:focus-within:bg-bg3">
        <label htmlFor={id} className="sr-only">
          Site address
        </label>
        <div className="flex h-12 min-w-0 items-center rounded-full border border-fg2 bg-bg2 px-5 transition-shadow duration-200 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-link sm:flex-1 sm:bg-transparent sm:pr-2">
          <span className="hidden text-fg2 sm:block">https://</span>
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
            className="h-full min-w-0 flex-1 bg-transparent text-[1.0625rem] text-fg placeholder:text-fg2 focus-visible:outline-none disabled:opacity-60 sm:pl-0.5"
          />
        </div>
        <button type="submit" disabled={loading} className="btn-primary group h-12 w-full px-6 text-[1.0625rem] sm:w-auto sm:shrink-0">
          {loading ? (
            <Loader2 className="size-5 motion-safe:animate-spin" aria-hidden />
          ) : null}
          {loading ? "Roasting" : "Roast it"}
          {!loading && (
            <ArrowRight
              className={`-mr-1 size-4 transition-[transform,opacity] duration-200 motion-safe:group-hover:translate-x-0.5 ${url.trim() ? "opacity-100" : "opacity-40"}`}
              aria-hidden
            />
          )}
        </button>
      </div>
      {models && models.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-3 sm:pl-5">
          <label htmlFor={`${id}-model`} className="text-[0.9375rem] text-fg2">
            Model
          </label>
          <select
            id={`${id}-model`}
            value={model}
            onChange={(e) => setModel(e.target.value)}
            disabled={loading}
            className="h-11 min-w-0 rounded-full border border-fg2 bg-bg px-4 text-[0.9375rem] text-fg disabled:opacity-60"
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
        <p role="status" aria-live="polite" className="mt-3 rounded-2xl bg-bg2 p-4 text-sm leading-5 wrap-anywhere text-fg2">
          {slow ? "Still working. Good roasts take time." : MESSAGES[msgIndex]}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-3 rounded-2xl border border-accent-text bg-bg2 p-4 text-sm leading-5 wrap-anywhere font-medium text-accent-text">
          {error}
        </p>
      )}
    </form>
  );
}
