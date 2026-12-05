import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { createExperientialProvider, ProviderHttpError } from "@/lib/providers/experiential";

const fetchMock = vi.fn();

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

const input = {
  system: "system prompt",
  userText: "page text",
  image: { data: "aGVsbG8=", mimeType: "image/png" },
};

function sentRequest(): { url: string; init: RequestInit; body: Record<string, unknown> } {
  const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
  return { url, init, body: JSON.parse(String(init.body)) };
}

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("EXPERIENTIAL_API_KEY", "test-key");
  vi.stubEnv("EXPERIENTIAL_BASE_URL", "");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("experiential provider", () => {
  it("posts an OpenAI-style chat completion and returns the content and finish reason", async () => {
    fetchMock.mockResolvedValueOnce(
      jsonResponse({ choices: [{ message: { content: '{"score":5}' }, finish_reason: "stop" }] }),
    );
    const provider = createExperientialProvider("gpt-5", { supportsVision: true });

    const out = await provider.generate(input);

    expect(out).toEqual({ text: '{"score":5}', finishReason: "stop" });
    const { url, init, body } = sentRequest();
    expect(url).toBe("https://api.experientiallabs.ai/v1/chat/completions");
    expect((init.headers as Record<string, string>).authorization).toBe("Bearer test-key");
    expect(body.model).toBe("gpt-5");
    expect(body.messages).toEqual([
      { role: "system", content: "system prompt" },
      {
        role: "user",
        content: [
          { type: "text", text: "page text" },
          { type: "image_url", image_url: { url: "data:image/png;base64,aGVsbG8=" } },
        ],
      },
    ]);
  });

  it("does not send the image to a model without vision", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ choices: [{ message: { content: "{}" } }] }));
    const provider = createExperientialProvider("text-only", { supportsVision: false });

    await provider.generate(input);

    const user = (sentRequest().body.messages as { content: unknown[] }[])[1];
    expect(user.content).toEqual([{ type: "text", text: "page text" }]);
  });

  it("uses EXPERIENTIAL_BASE_URL when set", async () => {
    vi.stubEnv("EXPERIENTIAL_BASE_URL", "https://gateway.example/");
    fetchMock.mockResolvedValueOnce(jsonResponse({ choices: [] }));

    const out = await createExperientialProvider("m", { supportsVision: false }).generate(input);

    expect(sentRequest().url).toBe("https://gateway.example/v1/chat/completions");
    expect(out.text).toBeUndefined();
  });

  it.each([
    [429, "rate_limited"],
    [503, "upstream_error"],
    [401, "unauthorized"],
    [400, "bad_request"],
  ] as const)("turns HTTP %i into a %s error with log fields", async (status, code) => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ error: "nope" }, status));
    const provider = createExperientialProvider("m", { supportsVision: true });

    const err = await provider.generate(input).catch((e: unknown) => e);

    expect(err).toBeInstanceOf(ProviderHttpError);
    expect(provider.errorFields(err)).toEqual({ httpStatus: status, errorCode: code });
  });

  it("passes a timeout or abort through and logs its name", async () => {
    fetchMock.mockRejectedValueOnce(new DOMException("The operation timed out.", "TimeoutError"));
    const provider = createExperientialProvider("m", { supportsVision: true });

    const err = await provider.generate(input).catch((e: unknown) => e);

    expect((err as Error).name).toBe("TimeoutError");
    expect(provider.errorFields(err)).toEqual({ errorCode: "TimeoutError" });
    expect(sentRequest().init.signal).toBeInstanceOf(AbortSignal);
  });

  it("reports a missing key without calling the gateway", async () => {
    vi.stubEnv("EXPERIENTIAL_API_KEY", "");
    const provider = createExperientialProvider("m", { supportsVision: true });

    expect(provider.missingConfig()).toBe("EXPERIENTIAL_API_KEY o'rnatilmagan");
    await expect(provider.generate(input)).rejects.toThrow("EXPERIENTIAL_API_KEY o'rnatilmagan");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
