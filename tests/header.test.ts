import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = path.resolve(__dirname, "..");
const read = (rel: string) => (existsSync(path.join(ROOT, rel)) ? readFileSync(path.join(ROOT, rel), "utf8") : "");

describe("header", () => {
  it("uses a 48px bar and a matching header space", () => {
    expect(read("app/globals.css")).toMatch(/--header-space:\s*3rem/);
    expect(read("components/site-header-frame.tsx")).toContain("h-12");
  });

  it("keeps blur off the <header> element itself", () => {
    const header = read("components/site-header-frame.tsx").match(/<header[^>]*>/);
    expect(header).not.toBeNull();
    expect(header![0]).not.toMatch(/glass-/);
  });

  it("switches to the desktop menu at 768px everywhere", () => {
    const src = read("components/site-header-frame.tsx") + read("components/header/mobile-menu.tsx");
    expect(src).toContain("(min-width: 768px)");
    expect(src).not.toContain("(min-width: 640px)");
  });

  it("has renamed the capsule", () => {
    for (const f of ["app/globals.css", "components/site-header-frame.tsx", "components/header/desktop-menu.tsx"])
      expect(read(f)).not.toContain("glass-capsule");
    expect(read("components/header/desktop-menu.tsx")).toContain("glass-bar");
  });

  it("reads no URL data, so dynamic pages like /roast/[id] can prerender the shell", () => {
    for (const f of ["components/site-header-frame.tsx", "components/header/desktop-menu.tsx", "components/header/mobile-menu.tsx"])
      expect(read(f), f).not.toMatch(/usePathname|useSearchParams|useParams/);
  });
});
