"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Flame, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const MESSAGES = [
  "Opening your site…",
  "Judging your headline…",
  "Counting the buzzwords…",
  "Looking for social proof…",
  "Sharpening the roast…",
];

export function RoastForm() {
  const router = useRouter();
  const [url, setUrl] = useState("");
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
        body: JSON.stringify({ url }),
      });
      if (res.status === 401) {
        // Sign up majburiy: login qilmagan foydalanuvchi avval kiradi.
        router.push("/login?message=" + encodeURIComponent("Roast uchun avval tizimga kiring."));
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { id?: string; error?: string };
      if (!res.ok || !data.id) throw new Error(data.error ?? "Xatolik yuz berdi");
      router.push(`/roast/${data.id}`);
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full" noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="url" className="sr-only">
          Sayt manzili
        </label>
        <input
          id="url"
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder="yourstartup.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={loading}
          aria-invalid={!!error}
          aria-describedby={error ? "url-error" : undefined}
          className="h-14 flex-1 rounded-xl border border-line bg-card2 px-4 text-lg text-fg placeholder:text-fg3 transition-colors focus-visible:border-fg3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30 disabled:opacity-60"
        />
        <Button type="submit" disabled={loading} className="h-14 rounded-xl px-8 text-lg font-semibold">
          {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Flame className="size-4" aria-hidden />}
          {loading ? "Roasting" : "Roast it"}
        </Button>
      </div>
      {loading && (
        <p role="status" aria-live="polite" className="mt-3 text-sm text-fg2">
          {slow ? "Still working — good roasts take time…" : MESSAGES[msgIndex]}
        </p>
      )}
      {error && (
        <p id="url-error" role="alert" className="mt-3 text-sm text-danger">
          {error}
        </p>
      )}
    </form>
  );
}
