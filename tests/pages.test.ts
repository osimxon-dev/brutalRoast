import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = path.resolve(__dirname, "..");
const read = (rel: string) => readFileSync(path.join(ROOT, rel), "utf8");

const PAGES: [string, string][] = [
  ["app/how-it-works/page.tsx", "How it works — BrutalRoast"],
  ["app/pricing/page.tsx", "Pricing — BrutalRoast"],
  ["app/faq/page.tsx", "FAQ — BrutalRoast"],
  ["app/guides/page.tsx", "Guides — BrutalRoast"],
  ["app/privacy/page.tsx", "Privacy — BrutalRoast"],
  ["app/terms/page.tsx", "Terms — BrutalRoast"],
  ["app/changelog/page.tsx", "What's new — BrutalRoast"],
];

describe("new pages", () => {
  it.each(PAGES)("%s has its title and the site shell", (file, title) => {
    const src = read(file);
    expect(src).toContain(`title: "${title}"`);
    expect(src).toMatch(/<SiteHeader \/>[\s\S]*<main id="main"[\s\S]*<SiteFooter \/>/);
  });

  it("how-it-works has the score anchor", () => {
    expect(read("app/how-it-works/page.tsx")).toContain('id="score"');
  });

  it("builds one page per guide", () => {
    const src = read("app/guides/[slug]/page.tsx");
    expect(src).toContain("generateStaticParams");
    expect(src).toContain("notFound()");
  });
});
