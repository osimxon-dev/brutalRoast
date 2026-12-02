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
          className="h-14 flex-1 border-2 border-paper bg-paper px-4 text-lg text-ink placeholder:text-ink/40 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60"
        />
        <Button type="submit" disabled={loading || !url.trim()} className="h-14 border-2 border-paper px-8 text-lg font-bold shadow-[5px_5px_0_0_#f4efe6]">
          {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Flame className="size-4" aria-hidden />}
          {loading ? "Roasting" : "Roast it"}
        </Button>
      </div>
      {loading && (
        <p role="status" aria-live="polite" className="mt-3 text-sm text-paper/60">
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
