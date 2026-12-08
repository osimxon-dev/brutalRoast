import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = path.resolve(__dirname, "..");
const read = (rel: string) => readFileSync(path.join(ROOT, rel), "utf8");

function files(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(path.join(ROOT, dir))) {
    const rel = path.join(dir, name);
    if (statSync(path.join(ROOT, rel)).isDirectory()) out.push(...files(rel));
    else if (/\.(tsx?|css)$/.test(name)) out.push(rel);
  }
  return out;
}

// app/roast/[id] endi yangi tizimda va qoidalarga bo'ysunadi. components/roast/* (to'lov branchi, hali merge
// bo'lmagan) alohida spec bilan o'zgaradi, shuning uchun hozircha tekshirilmaydi.
const PAYMENT_UI = /^components\/roast\//;
const ours = ["app", "components"].flatMap(files).filter((f) => !PAYMENT_UI.test(f));

describe("design rules (spec 4-5)", () => {
  it("uses no gradients", () => {
    const hits = ours.filter((f) => /gradient|bg-linear|bg-radial|bg-conic/.test(read(f)));
    expect(hits).toEqual([]);
  });

  it("uses backdrop-filter only on the header bar and its curtain", () => {
    const usage = /backdrop-filter\s*:|backdrop-blur|backdropFilter/;
    const css = read("app/globals.css")
      .replace(/\.glass-(bar|curtain)\s*\{[^}]*\}/g, "")
      .replace(/@supports not \(\(backdrop-filter[^{]*\{\s*\}/g, "");
    expect(css).not.toMatch(usage);
    const others = ours.filter((f) => f !== "app/globals.css" && usage.test(read(f)));
    expect(others).toEqual([]);
  });

  it("keeps hype words and emoji out of the copy", () => {
    const copy = [...ours, "lib/landing-example.ts", "lib/faq.ts", "lib/guides.ts", "lib/legal.ts", "lib/changelog.ts", "lib/site-nav.ts"];
    const hype = copy.filter((f) => /No signup|AI-powered|revolutionary|unlock your potential/i.test(read(f)));
    expect(hype).toEqual([]);
    // © va ™ ham Extended_Pictographic ichida, lekin emoji emas.
    const emoji = copy.filter((f) => /(?![©®™])\p{Extended_Pictographic}/u.test(read(f)));
    expect(emoji).toEqual([]);
  });

  it("has removed the red-pen components listed in spec section 11", () => {
    const removed = [
      "roast-marquee",
      "autopsy",
      "headline-test",
      "sins",
      "scroll-stamp",
      "ink-trail",
      "grade-card",
      "terminal-demo",
      "peek-block",
      "final-cta",
      "models-teaser",
    ].map((n) => `components/landing/${n}.tsx`);
    removed.push("components/footer-wordmark.tsx");
    expect(removed.filter((f) => existsSync(path.join(ROOT, f)))).toEqual([]);
  });
});
