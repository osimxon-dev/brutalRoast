import { describe, expect, it } from "vitest";
import { buildRoastBody } from "@/lib/roast-request";

const options = [{ slug: "gemini-3-5-flash-lite" }, { slug: "claude-sonnet-5-5" }];

describe("buildRoastBody", () => {
  it("sends the selected model in the POST body when the picker is shown", () => {
    expect(buildRoastBody("https://example.com", options, "claude-sonnet-5-5")).toEqual({
      url: "https://example.com",
      model: "claude-sonnet-5-5",
    });
  });

  it("sends the first (default) option as chosen", () => {
    expect(buildRoastBody("https://example.com", options, options[0].slug)).toEqual({
      url: "https://example.com",
      model: "gemini-3-5-flash-lite",
    });
  });

  it.each([
    ["no picker (models not passed)", undefined],
    ["an empty model list", []],
  ])("omits model for %s, so the server falls back to Gemini", (_why, models) => {
    const body = buildRoastBody("https://example.com", models, "gemini-3-5-flash-lite");
    expect(body).toEqual({ url: "https://example.com" });
    expect("model" in body).toBe(false);
  });

  it("omits model when nothing is selected", () => {
    expect(buildRoastBody("https://example.com", options, "")).toEqual({ url: "https://example.com" });
  });
});
