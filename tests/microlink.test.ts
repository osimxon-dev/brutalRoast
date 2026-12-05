import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { scrapeSite } from "@/lib/microlink";

const fetchMock = vi.fn();

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

const success = {
  status: "success",
  data: {
    title: "Example",
    description: "An example page",
    screenshot: { url: "https://cdn.example/shot.png" },
    text: "  Hello\n\n  world  ",
  },
};

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "log").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

function calledUrl(): URL {
  return new URL(fetchMock.mock.calls[0][0] as string);
}

function calledHeaders(): Record<string, string> {
  return (fetchMock.mock.calls[0][1] as { headers: Record<string, string> }).headers;
}

describe("scrapeSite", () => {
  it("sends the API key to pro.microlink.io (api.microlink.io rejects keys with EPRO)", async () => {
    vi.stubEnv("MICROLINK_API_KEY", "test-key");
    fetchMock.mockResolvedValueOnce(jsonResponse(success));

    await scrapeSite("https://example.com/");

    expect(calledUrl().origin).toBe("https://pro.microlink.io");
    expect(calledHeaders()["x-api-key"]).toBe("test-key");
  });

  it("uses the free endpoint without a key header when no key is set", async () => {
    vi.stubEnv("MICROLINK_API_KEY", "");
    fetchMock.mockResolvedValueOnce(jsonResponse(success));

    await scrapeSite("https://example.com/");

    expect(calledUrl().origin).toBe("https://api.microlink.io");
    expect(calledHeaders()["x-api-key"]).toBeUndefined();
  });

  it("passes the viewport as dotted query params", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(success));

    await scrapeSite("https://example.com/");

    const params = calledUrl().searchParams;
    expect(params.get("url")).toBe("https://example.com/");
    expect(params.get("viewport.width")).toBe("1440");
    expect(params.get("viewport.height")).toBe("900");
    expect(params.has("viewport")).toBe(false);
  });

  it("maps a successful response and collapses whitespace in the text", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(success));

    await expect(scrapeSite("https://example.com/")).resolves.toEqual({
      screenshotUrl: "https://cdn.example/shot.png",
      title: "Example",
      description: "An example page",
      text: "Hello world",
    });
  });

  it("surfaces the Microlink error code in the error and the metric", async () => {
    vi.stubEnv("MICROLINK_API_KEY", "test-key");
    fetchMock.mockResolvedValueOnce(
      jsonResponse({ status: "fail", code: "EAUTH", message: "Invalid API key." }, 403),
    );

    await expect(scrapeSite("https://example.com/", { requestId: "req-1" })).rejects.toThrow(
      "Microlink EAUTH: Invalid API key.",
    );
    const metric = vi.mocked(console.log).mock.calls.map((c) => String(c[0])).find((l) => l.startsWith("[metric]"));
    expect(metric).toContain('"status":"EAUTH"');
    expect(metric).toContain('"request_id":"req-1"');
  });

  it("falls back to the HTTP status when the error body is not JSON", async () => {
    fetchMock.mockResolvedValueOnce(new Response("Bad gateway", { status: 502 }));

    await expect(scrapeSite("https://example.com/")).rejects.toThrow("Microlink http_502");
  });
});
