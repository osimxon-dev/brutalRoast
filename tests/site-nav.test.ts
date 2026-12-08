import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { FOOTER_COLUMNS, HEADER_LINKS, HEADER_MENUS, LEGAL_LINKS } from "@/lib/site-nav";
import { MODELS, VENDORS, liveModel } from "@/lib/models";
import { GUIDES } from "@/lib/guides";

const ROOT = path.resolve(__dirname, "..");

function tsxFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return tsxFiles(full);
    return full.endsWith(".tsx") ? [full] : [];
  });
}
const SOURCES = [...tsxFiles(path.join(ROOT, "app")), ...tsxFiles(path.join(ROOT, "components"))].map((f) =>
  readFileSync(f, "utf8"),
);

/** href haqiqiy sahifaga (va bo'lsa, haqiqiy langarga) olib boradimi. */
function resolves(href: string): boolean {
  const [p, hash] = href.split("#");
  const dynamic: [string, string[]][] = [
    ["/models/", MODELS.map((m) => m.slug)],
    ["/vendors/", VENDORS.map((v) => v.id)],
    ["/guides/", GUIDES.map((g) => g.slug)],
  ];
  let ok: boolean;
  const dyn = dynamic.find(([prefix]) => p.startsWith(prefix));
  if (p === "/") ok = existsSync(path.join(ROOT, "app/page.tsx"));
  else if (dyn) ok = dyn[1].includes(p.slice(dyn[0].length));
  else ok = existsSync(path.join(ROOT, `app${p}/page.tsx`));
  if (ok && hash) ok = SOURCES.some((s) => s.includes(`id="${hash}"`));
  return ok;
}

const ALL = [
  ...HEADER_MENUS.flatMap((m) => m.groups.flatMap((g) => g.links)),
  ...HEADER_LINKS,
  ...FOOTER_COLUMNS.flatMap((c) => c.links),
  ...LEGAL_LINKS,
];

describe("site navigation", () => {
  it("every link opens a real page", () => {
    for (const l of ALL) expect(resolves(l.href), l.href).toBe(true);
  });

  it("the resolver rejects missing pages and anchors", () => {
    expect(resolves("/nope")).toBe(false);
    expect(resolves("/models/nope")).toBe(false);
    expect(resolves("/pricing#nope")).toBe(false);
  });

  it("has three menus and a plain Pricing link", () => {
    expect(HEADER_MENUS.map((m) => m.label)).toEqual(["Roast", "Learn", "Models"]);
    expect(HEADER_LINKS).toEqual([{ label: "Pricing", href: "/pricing" }]);
    for (const m of HEADER_MENUS) {
      expect(m.groups[0].size).toBe("large");
      expect(m.groups.slice(1).every((g) => g.size === "small")).toBe(true);
    }
  });

  it("lists every lab, only flagship models, and marks the live model in words", () => {
    const models = HEADER_MENUS.find((m) => m.label === "Models")!;
    const group = (h: string) => models.groups.find((g) => g.heading === h)!;
    expect(group("By lab").links.map((l) => l.href)).toEqual(VENDORS.map((v) => `/vendors/${v.id}`));
    expect(group("Flagship models").links.map((l) => l.href)).toEqual(
      MODELS.filter((m) => m.kind === "Flagship").map((m) => `/models/${m.slug}`),
    );
    expect(models.groups[0].links).toContainEqual({
      label: liveModel().name,
      href: `/models/${liveModel().slug}`,
      note: "Live",
    });
  });

  it("has four footer columns and two legal links", () => {
    expect(FOOTER_COLUMNS.map((c) => c.heading)).toEqual(["Product", "Learn", "Models", "AI labs"]);
    expect(LEGAL_LINKS.map((l) => l.href)).toEqual(["/privacy", "/terms"]);
  });
});
