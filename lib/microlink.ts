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

async function fetchSite(url: string): Promise<ScrapeResult> {
  const params = new URLSearchParams({
    url,
    screenshot: "true",
    meta: "true",
    "data.text.selector": "body",
    "data.text.type": "text",
    viewport: JSON.stringify({ width: 1440, height: 900 }),
  });
  const headers: Record<string, string> = {};
  if (process.env.MICROLINK_API_KEY) headers["x-api-key"] = process.env.MICROLINK_API_KEY;

  const res = await fetch(`https://api.microlink.io/?${params}`, {
    headers,
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new MicrolinkError(`Microlink xatosi: ${res.status}`, res.status);
  const json = (await res.json()) as {
    status: string;
    data?: {
      title?: string | null;
      description?: string | null;
      screenshot?: { url?: string } | null;
      text?: { text?: string } | string | null;
    };
  };
  if (json.status !== "success" || !json.data) {
    throw new MicrolinkError("Saytni o'qib bo'lmadi", `microlink:${json.status}`);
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
