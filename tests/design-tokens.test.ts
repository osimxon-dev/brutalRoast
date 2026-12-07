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

  // Tokenlar --c-* o'zgaruvchilariga ishora qiladi; qiymatlar :root (yorug') va dark media blokida.
  const css = read("app/globals.css");
  const darkAt = css.indexOf("@media (prefers-color-scheme: dark)");
  const darkBlock = darkAt === -1 ? "" : css.slice(darkAt);
  const TOKENS = ["bg", "bg2", "bg3", "fg", "fg2", "line", "accent", "accent-text", "link"];

  it("maps every token to its palette variable", () => {
    for (const t of TOKENS) expect(css).toContain(`--color-${t}: var(--c-${t})`);
  });

  it("defines the spec palette for the light appearance", () => {
    for (const decl of [
      "--c-bg: #ffffff",
      "--c-bg2: #f5f5f7",
      "--c-bg3: #ffffff",
      "--c-fg: #1d1d1f",
      "--c-fg2: #6e6e73",
      "--c-line: #d2d2d7",
      "--c-accent: #ff3b30",
      "--c-accent-text: #d70015",
      "--c-link: #0066cc",
    ]) {
      expect(css).toContain(decl);
    }
  });

  it("overrides every token for the dark appearance", () => {
    expect(darkAt).toBeGreaterThan(-1);
    for (const decl of [
      "--c-bg: #000000",
      "--c-bg2: #1c1c1e",
      "--c-bg3: #2c2c2e",
      "--c-fg: #f5f5f7",
      "--c-fg2: #a1a1a6",
      "--c-line: #424245",
      "--c-accent: #ff453a",
      "--c-accent-text: #ff6961",
      "--c-link: #2997ff",
    ]) {
      expect(darkBlock).toContain(decl);
    }
  });

  it("follows the system appearance with no class-based dark variant", () => {
    expect(css).toContain("color-scheme: light dark");
    expect(css).not.toMatch(/@custom-variant\s+dark/);
  });

  it("sets a light and a dark themeColor", () => {
    const layout = read("app/layout.tsx");
    expect(layout).toContain('colorScheme: "light dark"');
    expect(layout).toContain('{ media: "(prefers-color-scheme: light)", color: "#ffffff" }');
    expect(layout).toContain('{ media: "(prefers-color-scheme: dark)", color: "#000000" }');
  });
});
