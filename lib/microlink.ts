import "server-only";
import { logMetric, metricIds, type CallContext } from "@/lib/metric";

export type ScrapeResult = {
  screenshotUrl: string | null;
  title: string | null;
  description: string | null;
  text: string;
};

const MAX_TEXT = 8000;

class MicrolinkError extends Error {
  constructor(
    message: string,
    readonly status: string | number,
  ) {
    super(message);
  }
}

export async function scrapeSite(url: string, ctx: CallContext = {}): Promise<ScrapeResult> {
  const started = Date.now();
  let status: string | number = "ok";
  try {
    return await fetchSite(url);
  } catch (e) {
    if (e instanceof MicrolinkError) status = e.status;
    else status = e instanceof Error && e.name === "TimeoutError" ? "timeout" : "error";
    throw e;
  } finally {
    logMetric({
      service: "microlink",
      op: "scrape",
      status,
      durationMs: Date.now() - started,
      ...metricIds(ctx),
    });
  }
}

// Kalitli so'rov faqat pro.microlink.io ga: api.microlink.io kalitni ko'rsa 400 EPRO qaytaradi.
const FREE_ENDPOINT = "https://api.microlink.io/";
const PRO_ENDPOINT = "https://pro.microlink.io/";
// Microlink o'zi 30s (bepul kalit) dan keyin ETIMEOUT qaytaradi; aniq kodni olish uchun biroz ko'proq kutamiz.
const TIMEOUT_MS = 35_000;

type MicrolinkResponse = {
  status?: string;
  code?: string;
  message?: string;
  data?: {
    title?: string | null;
    description?: string | null;
    screenshot?: { url?: string } | null;
    text?: { text?: string } | string | null;
  };
};

async function fetchSite(url: string): Promise<ScrapeResult> {
  const params = new URLSearchParams({
    url,
    screenshot: "true",
    meta: "true",
    "data.text.selector": "body",
    "data.text.type": "text",
    "viewport.width": "1440",
    "viewport.height": "900",
  });
  const apiKey = process.env.MICROLINK_API_KEY?.trim();
  const endpoint = apiKey ? PRO_ENDPOINT : FREE_ENDPOINT;
  const headers: Record<string, string> = apiKey ? { "x-api-key": apiKey } : {};

  const res = await fetch(`${endpoint}?${params}`, {
    headers,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const json = (await res.json().catch(() => null)) as MicrolinkResponse | null;
  if (!res.ok || json?.status !== "success" || !json.data) {
    // Microlink xato kodini javob tanasida beradi (EPRO, EAUTH, ERATE, ETIMEOUT...): u log va metrikaga tushadi.
    const code = json?.code ?? `http_${res.status}`;
    throw new MicrolinkError(`Microlink ${code}: ${json?.message ?? res.statusText}`, code);
  }

  const raw = json.data.text;
  const text = (typeof raw === "string" ? raw : raw?.text ?? "").replace(/\s+/g, " ").trim();
  return {
    screenshotUrl: json.data.screenshot?.url ?? null,
    title: json.data.title ?? null,
    description: json.data.description ?? null,
    text: text.slice(0, MAX_TEXT),
  };
}
