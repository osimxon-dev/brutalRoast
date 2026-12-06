import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = path.resolve(__dirname, "..");

function files(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(path.join(ROOT, dir))) {
    const rel = path.join(dir, name);
    if (statSync(path.join(ROOT, rel)).isDirectory()) out.push(...files(rel));
    else if (/\.(tsx?|css)$/.test(name)) out.push(rel);
  }
  return out;
}

const read = (rel: string) => readFileSync(path.join(ROOT, rel), "utf8");

// Eski "qizil ruchka" palitrasi: hex va rgb() ko'rinishlari.
const OLD_HEX = /f1ece1|e7e0d0|faf7f1|cdc3af|15130f|47433b|6b655a|e2311b|b5240f|c4261a/i;
const OLD_RGB = /\b(241[ _,]+236[ _,]+225|21[ _,]+19[ _,]+15|226[ _,]+49[ _,]+27)\b/;

describe("design tokens", () => {
  it("has no old palette values in app, components, lib", () => {
    const hits = ["app", "components", "lib"]
      .flatMap(files)
      .filter((f) => OLD_HEX.test(read(f)) || OLD_RGB.test(read(f)));
    expect(hits).toEqual([]);
  });

  it("defines the spec palette", () => {
    const css = read("app/globals.css");
    for (const decl of [
      "--color-bg: #ffffff",
      "--color-bg2: #f5f5f7",
      "--color-fg: #1d1d1f",
      "--color-fg2: #6e6e73",
      "--color-line: #d2d2d7",
      "--color-accent: #ff3b30",
      "--color-accent-text: #d70015",
      "--color-link: #0066cc",
    ]) {
      expect(css).toContain(decl);
    }
  });

  it("sets themeColor to white", () => {
    expect(read("app/layout.tsx")).toContain('themeColor: "#ffffff"');
  });
});
