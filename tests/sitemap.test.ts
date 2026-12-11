import { afterEach, describe, expect, it, vi } from "vitest";
import sitemap from "@/app/sitemap";

const paths = [
  "/",
  "/how-it-works",
  "/pricing",
  "/faq",
  "/guides",
  "/guides/above-the-fold",
  "/guides/headlines",
  "/guides/calls-to-action",
  "/guides/social-proof",
  "/privacy",
  "/terms",
  "/changelog",
  "/models",
];

afterEach(() => vi.unstubAllEnvs());

describe("sitemap", () => {
  it("lists exactly the requested public content pages with the configured origin", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "https://preview.example.com/");
    expect(sitemap().map(({ url }) => url).sort()).toEqual(
      paths.map((path) => `https://preview.example.com${path}`).sort(),
    );
  });

  it("falls back to the production origin", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_URL", undefined);
    expect(sitemap()[0]?.url).toBe("https://brutalroast.vercel.app/");
  });
});
