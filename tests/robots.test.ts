import { afterEach, describe, expect, it, vi } from "vitest";
import robots from "@/app/robots";

afterEach(() => vi.unstubAllEnvs());

describe("robots.txt", () => {
  it("points crawlers at the sitemap on the configured origin", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "https://preview.example.com/");
    expect(robots().sitemap).toBe("https://preview.example.com/sitemap.xml");
  });

  it("falls back to the production origin", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "");
    expect(robots().sitemap).toBe("https://brutalroast.vercel.app/sitemap.xml");
  });

  it("keeps the API out but lets crawlers read report pages and their noindex tag", () => {
    expect(robots().rules).toEqual({ userAgent: "*", allow: "/", disallow: "/api/" });
  });
});
