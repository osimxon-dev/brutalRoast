import "server-only";
import type { ProviderErrorFields, ProviderInput, ProviderOutput, RoastProvider } from "@/lib/providers/types";

// OpenAI-compatible gateway (platform.experientiallabs.ai). Sinovdan (vision, validatsiya, narx) o'tmaguncha
// lib/providers/index.ts da hech bir slug bu adapterga ulanmaydi.
const DEFAULT_BASE_URL = "https://api.experientiallabs.ai";
const TIMEOUT_MS = 60_000;

export class ProviderHttpError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: "rate_limited" | "upstream_error" | "bad_request" | "unauthorized" | "http_error",
  ) {
    super(message);
    this.name = "ProviderHttpError";
  }
}

function codeFor(status: number): ProviderHttpError["code"] {
  if (status === 429) return "rate_limited";
  if (status >= 500) return "upstream_error";
  if (status === 401 || status === 403) return "unauthorized";
  if (status === 400) return "bad_request";
  return "http_error";
}

function errorFields(e: unknown): ProviderErrorFields {
  if (e instanceof ProviderHttpError) return { httpStatus: e.status, errorCode: e.code };
  return { errorCode: e instanceof Error ? e.name : "unknown" };
}

type ChatCompletion = {
  choices?: { message?: { content?: string | null }; finish_reason?: string | null }[];
};

export function createExperientialProvider(apiId: string, opts: { supportsVision: boolean }): RoastProvider {
  return {
    name: "experiential",
    apiId,
    supportsVision: opts.supportsVision,
    missingConfig: () => (process.env.EXPERIENTIAL_API_KEY ? null : "EXPERIENTIAL_API_KEY o'rnatilmagan"),
    errorFields,
    async generate(input: ProviderInput, signal?: AbortSignal): Promise<ProviderOutput> {
      const key = process.env.EXPERIENTIAL_API_KEY;
      if (!key) throw new Error("EXPERIENTIAL_API_KEY o'rnatilmagan");
      const base = (process.env.EXPERIENTIAL_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, "");

      const userContent: unknown[] = [{ type: "text", text: input.userText }];
      if (input.image && opts.supportsVision) {
        userContent.push({
          type: "image_url",
          image_url: { url: `data:${input.image.mimeType};base64,${input.image.data}` },
        });
      }

      const timeout = AbortSignal.timeout(TIMEOUT_MS);
      const res = await fetch(`${base}/v1/chat/completions`, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
        body: JSON.stringify({
          model: apiId,
          temperature: 0.7,
          messages: [
            { role: "system", content: input.system },
            { role: "user", content: userContent },
          ],
        }),
        signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
      });

      if (!res.ok) {
        await res.body?.cancel();
        const code = codeFor(res.status);
        const hint = code === "bad_request" && input.image ? " (rasm yuborilgan: model vision'ni qabul qilmasligi mumkin)" : "";
        throw new ProviderHttpError(`Gateway HTTP ${res.status}${hint}`, res.status, code);
      }

      const json = (await res.json()) as ChatCompletion;
      const choice = json.choices?.[0];
      return {
        text: choice?.message?.content ?? undefined,
        finishReason: choice?.finish_reason ?? undefined,
      };
    },
  };
}
