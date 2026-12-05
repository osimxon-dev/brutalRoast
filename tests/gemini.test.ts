import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const generateContent = vi.hoisted(() => vi.fn());

vi.mock("@google/genai", async (importOriginal) => {
  const mod = await importOriginal<typeof import("@google/genai")>();
  class FakeGoogleGenAI {
    models = { generateContent };
  }
  return { ...mod, GoogleGenAI: FakeGoogleGenAI };
});

import { ApiError } from "@google/genai";
import { generateRoast, RoastGenerationError } from "@/lib/gemini";
import type { ScrapeResult } from "@/lib/microlink";

const site: ScrapeResult = {
  screenshotUrl: null,
  title: "Example",
  description: "An example page",
  text: "Hello world",
};

const fix = (n: number) => ({ area: `Area ${n}`, problem: "p", exact_fix: "f" });

function validRoast() {
  return {
    score: 4.5,
    score_label: "Needs work",
    savage_summary: "Bad. Really bad.",
    free_points: [1, 2, 3].map((n) => ({ title: `t${n}`, roast: `r${n}` })),
    paid_solution: {
      rewritten_hero: { headline: "h", subheadline: "s", cta_button: "c" },
      value_props: ["a", "b", "c"],
      actionable_fixes: [1, 2, 3, 4, 5, 6, 7].map(fix),
    },
  };
}

function modelResponse(text: string | undefined, finishReason = "STOP") {
  return { text, candidates: [{ finishReason }], promptFeedback: undefined };
}

/** `[metric] {...}` qatorlarini obyekt sifatida qaytaradi. */
function metrics(): Record<string, unknown>[] {
  return vi
    .mocked(console.log)
    .mock.calls.map(([line]) => String(line))
    .filter((line) => line.startsWith("[metric] "))
    .map((line) => JSON.parse(line.slice("[metric] ".length)));
}

beforeEach(() => {
  generateContent.mockReset();
  vi.stubEnv("GEMINI_API_KEY", "test-key");
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("generateRoast", () => {
  it("calls gemini-3.5-flash-lite (gemini-2.5-flash returns 404 for new users)", async () => {
    generateContent.mockResolvedValueOnce(modelResponse(JSON.stringify(validRoast())));

    const result = await generateRoast("https://example.com/", site);

    expect(generateContent).toHaveBeenCalledTimes(1);
    expect(generateContent.mock.calls[0][0].model).toBe("gemini-3.5-flash-lite");
    expect(result.score).toBe(4.5);
    expect(metrics()).toEqual([expect.objectContaining({ service: "gemini", status: "ok", valid: true })]);
  });

  it("logs the HTTP status and error code when the API rejects the call, without retrying", async () => {
    const body = JSON.stringify({
      error: { code: 404, message: "This model is no longer available to new users.", status: "NOT_FOUND" },
    });
    generateContent.mockRejectedValueOnce(new ApiError({ message: body, status: 404 }));

    await expect(generateRoast("https://example.com/", site)).rejects.toBeInstanceOf(ApiError);

    expect(generateContent).toHaveBeenCalledTimes(1);
    expect(metrics()).toEqual([
      expect.objectContaining({ status: "error", httpStatus: 404, errorCode: "NOT_FOUND", attempt: 1 }),
    ]);
  });

  it("logs the error name for failures that are not API errors", async () => {
    generateContent.mockRejectedValueOnce(new TypeError("fetch failed"));

    await expect(generateRoast("https://example.com/", site)).rejects.toThrow("fetch failed");

    const [metric] = metrics();
    expect(metric).toMatchObject({ status: "error", errorCode: "TypeError" });
    expect(metric).not.toHaveProperty("httpStatus");
  });

  it("logs finishReason when the model returns no text, then gives up after 2 attempts", async () => {
    generateContent.mockResolvedValue(modelResponse(undefined, "SAFETY"));

    await expect(generateRoast("https://example.com/", site)).rejects.toBeInstanceOf(RoastGenerationError);

    expect(generateContent).toHaveBeenCalledTimes(2);
    expect(metrics()).toEqual([
      expect.objectContaining({ status: "ok", valid: false, finishReason: "SAFETY", attempt: 1 }),
      expect.objectContaining({ status: "ok", valid: false, finishReason: "SAFETY", attempt: 2 }),
    ]);
  });

  it("logs promptFeedback.blockReason when the prompt itself is blocked", async () => {
    generateContent.mockResolvedValue({ text: undefined, candidates: undefined, promptFeedback: { blockReason: "SAFETY" } });

    await expect(generateRoast("https://example.com/", site)).rejects.toBeInstanceOf(RoastGenerationError);

    expect(metrics()[0]).toMatchObject({ valid: false, blockReason: "SAFETY" });
  });

  it("logs zod issues by path without the model's text, then retries", async () => {
    const bad = validRoast();
    bad.savage_summary = "LEAK ".repeat(100);
    bad.paid_solution.actionable_fixes = bad.paid_solution.actionable_fixes.slice(0, 6);
    generateContent
      .mockResolvedValueOnce(modelResponse(JSON.stringify(bad)))
      .mockResolvedValueOnce(modelResponse(JSON.stringify(validRoast())));

    const result = await generateRoast("https://example.com/", site);

    expect(result.score_label).toBe("Needs work");
    expect(generateContent).toHaveBeenCalledTimes(2);
    const [label, details] = vi.mocked(console.error).mock.calls[0];
    expect(label).toBe("[gemini] invalid output, attempt 1");
    expect(details).toMatchObject({ finishReason: "STOP" });
    const problem = (details as { problem: string }).problem;
    expect(problem).toContain("savage_summary");
    expect(problem).toContain("paid_solution.actionable_fixes");
    expect(problem).not.toContain("LEAK");
  });
});
