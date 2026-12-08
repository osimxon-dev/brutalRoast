# Site Pages and Navigation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add 11 real content pages, one source of navigation links, an Apple-style footer, and a full-width header with flyout menus and a drill-down mobile menu.

**Architecture:**
- **Content:** copy lives in typed data modules under `lib/` (`faq`, `guides`, `legal`, `changelog`, `site-nav`). Plain server pages render it through three small shared components: `FaqList`, `DocSections` and `PricingPlans`.
- **Navigation data:** `lib/site-nav.ts` is the single source for the header, the mobile menu and the footer. Server components hand plain link objects to the client header.
- **Header:** a server shell and a client frame. Desktop flyouts use Base UI `NavigationMenu`: portaled to the body, anchored to the bar, full width. Below 768px a custom drill-down menu takes over.

**Tech Stack:** Next.js 16.4 App Router (cacheComponents, typed `PageProps`), React 19, Tailwind v4, `@base-ui/react` 1.9 `NavigationMenu`, lucide-react, Vitest (node environment, no DOM).

**Spec:** `docs/superpowers/specs/2026-12-07-site-pages-and-navigation-design.md`

## Global Constraints

- **Git:**
  - Branch `feature/site-pages-nav`, PR base `feature/dark-mode`.
  - No commits or pushes until the user says so. Each task ends at a green checkpoint instead.
- **Files not to touch:** `package.json`, `app/layout.tsx`, `lib/types.ts`, migrations, API routes, server `lib/` code, `components/roast/*`.
- **Shared files:** `app/globals.css` changes need a tracker notice in the PR body.
- **Colors:** tokens only (`bg`, `bg2`, `bg3`, `fg`, `fg2`, `line`, `accent`, `accent-text`, `link`). Both light and dark must work.
- **Copy:**
  - English, short, no "!".
  - No hype words: "No signup", "AI-powered", "revolutionary", "unlock your potential".
  - No emoji.
  - No invented numbers, studies, customers, quotes, logos or real-company examples.
  - Facts about data handling come only from spec §7.8.
- **No contact email anywhere** (user: "Email'siz, boshlayver"):
  - no "Contact" section on `/privacy` or `/terms`;
  - no "Can I delete my roasts?" question.
- **Effects:** no gradients. `backdrop-filter` only inside `.glass-bar` and `.glass-curtain`.
- **HIG:**
  - Touch targets at least 44px. Small flyout links at least 32px.
  - Text contrast at least 4.5:1.
  - Reduced motion: no animation.
  - Reduced transparency and increased contrast: opaque surfaces.
- **Next.js:**
  - Before Next-specific code, read the matching page in `node_modules/next/dist/docs/`: `generate-static-params`, `generate-metadata`, `use-pathname`.
  - Dynamic pages use `PageProps<"/guides/[slug]">`, as in `app/models/[slug]/page.tsx`.
- **Page shell:**
  - Markup: `<SiteHeader />` + `<main id="main" className="flex-1">` + `<SiteFooter />`.
  - Metadata title: `"<Name> — BrutalRoast"`.
  - Containers: `mx-auto w-full max-w-[64rem] px-5 sm:px-6`. Reading column `max-w-[42rem]`.
- **Old anchors stay:** the homepage keeps `id="how"`, `id="pricing"`, `id="faq"` and `id="example"`.
- **Test runs:** every checkpoint needs `npm test` green. The last task also needs `npm run lint` and `npm run build`.

## Review Focus

1. **Tablet touch (768–1024px).**
   - Tapping Roast, Learn or Models opens the panel without navigating.
   - A second tap, or a tap on the curtain, closes it.
   - Covered in Task 6, step 7.
2. **Pointer travel.**
   - Moving from Roast to Models swaps the panel contents without closing it.
   - Moving diagonally down into the panel never closes or flickers it.
   - Covered in Task 6, step 7.
3. **Keyboard.**
   - Desktop: Tab to Models, Enter opens, Tab reaches "All models", Escape closes and focus returns to the trigger.
   - Mobile: Back returns focus to the section button. Escape closes the menu and focus returns to the hamburger.
   - Covered in Task 6, step 7.
4. **Header height change.**
   - The homepage zoom pins the report card under the 48px bar with no overlap at 1280px and 375px.
   - `/#faq` and `/how-it-works#score` land below the bar.
   - Covered in Task 6, step 7.
5. **Accessibility settings.** In dark mode, reduced transparency and increased contrast, the bar, the panel and the curtain stay legible and the fallbacks are opaque. Covered in Task 6, step 7.

---

### Task 1: Shared FAQ and pricing pieces, homepage links

**Files:**
- Create: `lib/faq.ts`, `components/faq-list.tsx`, `components/pricing-plans.tsx`, `tests/content.test.ts`
- Modify: `components/landing/faq.tsx`, `components/landing/pricing.tsx`, `components/landing/how-it-works.tsx`, `components/landing/example-report.tsx:61`, `app/roast/[id]/report-view.tsx:77`, `tests/design-rules.test.ts` (copy list)

**Interfaces:**
- Produces:
  - `type FaqItem = { q: string; a: string; home?: number; link?: { href: string; label: string } }`
  - `type FaqGroup = { id: "roast" | "account" | "privacy" | "payments"; title: string; items: FaqItem[] }`
  - `FAQ_GROUPS: FaqGroup[]`
  - `homeFaq(): FaqItem[]` returns the items that have `home`, sorted by it.
  - `FaqList({ items }: { items: FaqItem[] })`
  - `PricingPlans({ headingLevel }: { headingLevel?: 2 | 3 })` defaults to 3 and renders both cards with ids `plan-free` and `plan-full`.

- [ ] **Step 1: Write the failing tests in `tests/content.test.ts`**

```ts
it("keeps the homepage FAQ word for word", () => {
  expect(homeFaq().map((i) => i.q)).toEqual([
    "Is the roast free?", "Why do I need an account?", "What will the $5 fix include?",
    "Which pages can you roast?", "Which model reads my page?", "How accurate is it?",
  ]);
});
it("groups the full FAQ without promising deletion", () => {
  expect(FAQ_GROUPS.map((g) => g.title)).toEqual(["The roast", "Account and limits", "Privacy", "Payments"]);
  const qs = FAQ_GROUPS.flatMap((g) => g.items.map((i) => i.q));
  expect(new Set(qs).size).toBe(qs.length);
  expect(qs).toEqual(expect.arrayContaining([
    "Who can see my report?", "Can I sign in with Google?", "What do you store?", "When can I buy the full fix?",
  ]));
  expect(qs.join(" ")).not.toMatch(/delete/i);
});
```

- [ ] **Step 2: Run the test and confirm it fails**

Run: `npx vitest run tests/content.test.ts`. Expected: FAIL, cannot resolve `@/lib/faq`.

- [ ] **Step 3: Implement `lib/faq.ts`**
  - Move the six existing Q&As from `components/landing/faq.tsx` verbatim, keeping the `${liveModel().name}` template. Set `home` 1–6 in the current order.
  - **New answers,** using only spec §7.8 facts:
    - **Report visibility:** anyone with the link can open it; we ask search engines not to index reports; there is no public list of them.
    - **Storage:** what we store, with `link: { href: "/privacy", label: "Read the privacy page" }`.
    - **Google:** yes.
    - **Full fix:** payments are not live yet, and the pricing page will say when they are.
  - **Groups:**
    - The roast: free, pages, model, accuracy, report visibility.
    - Account and limits: account, Google.
    - Privacy: storage.
    - Payments: $5 fix, when.

- [ ] **Step 4: Move the accordion markup into `components/faq-list.tsx`**
  - Move the `<details>` markup from `components/landing/faq.tsx` unchanged.
  - When `link` is set, add a `link-more` after the answer.
  - `components/landing/faq.tsx` keeps `export function Faq()`, `id="faq"` and its h2. It renders `<FaqList items={homeFaq()} />` plus a `link-more` "All questions" that points to `/faq`.

- [ ] **Step 5: Move the plan cards into `components/pricing-plans.tsx`**
  - Move `FREE`, `FULL`, `List` and the two `<article>`s from `components/landing/pricing.tsx`. The plan title tag follows `headingLevel`.
  - `Pricing()` keeps `id="pricing"`, its h2 and its lead, then renders `<PricingPlans />` and a `link-more` "Pricing details" that points to `/pricing`.

- [ ] **Step 6: Point the homepage at the new pages**
  - `how-it-works.tsx`: add a `link-more` "How a roast works" pointing to `/how-it-works`, under the list.
  - `example-report.tsx:61`: change `<a href="#pricing">` to `<Link href="/pricing">`.
  - `report-view.tsx:77`: change `/#pricing` to `/pricing`.

- [ ] **Step 7: Extend the copy scan**

In `tests/design-rules.test.ts`, add `"lib/faq.ts"` to the `copy` array of the copy test.

- [ ] **Step 8: Run the tests**

Run: `npm test`. Expected: all PASS.

- [ ] **Step 9: Checkpoint.** Make no commit. Check the homepage at `/` in the browser: FAQ, pricing and the how-it-works section all look unchanged except for the new links.

### Task 2: Product pages — `/how-it-works`, `/pricing`, `/faq`

**Files:**
- Create: `app/how-it-works/page.tsx`, `app/pricing/page.tsx`, `app/faq/page.tsx`, `tests/pages.test.ts`

**Interfaces:**
- Consumes: `FAQ_GROUPS`, `FaqList`, `PricingPlans` (Task 1); `liveModel()` (`lib/models.ts`).

- [ ] **Step 1: Write the failing test in `tests/pages.test.ts`**

Use the same `read` helper as `design-rules.test.ts`.

```ts
const PAGES: [string, string][] = [
  ["app/how-it-works/page.tsx", "How it works — BrutalRoast"],
  ["app/pricing/page.tsx", "Pricing — BrutalRoast"],
  ["app/faq/page.tsx", "FAQ — BrutalRoast"],
];
it.each(PAGES)("%s has its title and the site shell", (file, title) => {
  const src = read(file);
  expect(src).toContain(`title: "${title}"`);
  expect(src).toMatch(/<SiteHeader \/>[\s\S]*<main id="main"[\s\S]*<SiteFooter \/>/);
});
it("how-it-works has the score anchor", () => {
  expect(read("app/how-it-works/page.tsx")).toContain('id="score"');
});
```

- [ ] **Step 2: Run the test and confirm it fails**

Run: `npx vitest run tests/pages.test.ts`. Expected: FAIL with ENOENT.

- [ ] **Step 3: Build `/how-it-works`, following spec §7.1**
  - **h1:** "How a roast works."
  - **Steps:** four numbered steps. Step 3 names `liveModel().name`.
  - **"What the model looks at":**
    - The free roast gives the three biggest problems, each tied to something visible or written on the page. This comes from `lib/prompts/roast-system.ts`.
    - The full fix (Coming soon) is organised around seven areas: Above the Fold, Social Proof, Pricing, CTA, Copy, Trust, Navigation. One plain sentence for each.
  - **`<section id="score">` "What the score means":** the score runs from 1.0 to 10.0 with one decimal. The model is told most pages deserve 3 to 6.
  - **"Limits":** public pages only; no login, localhost or private network addresses; 5 roasts an hour and 20 a day per account; the report is an opinion.
  - **CTA:** `btn-primary` "Roast my page" pointing to `/roast`.

- [ ] **Step 4: Build `/pricing`**
  - h1 "Pricing." and a lead.
  - `<PricingPlans headingLevel={2} />`.
  - h2 "Questions about pricing" with `<FaqList>` of the `payments` group.
  - A `link-more` pointing to `/faq`.

- [ ] **Step 5: Build `/faq`**
  - h1 "Questions and answers."
  - One `<section aria-labelledby>` per group, each with an h2 and a `<FaqList>`.

- [ ] **Step 6: Run the tests**

Run: `npm test`. Expected: all PASS.

- [ ] **Step 7: Checkpoint.** Make no commit. Open the three pages at 1280px and 375px. Headings, cards and the accordions should render, and the console should be clean.

### Task 3: Guides — `/guides` and four guides

**Files:**
- Create: `lib/guides.ts`, `components/doc-sections.tsx`, `app/guides/page.tsx`, `app/guides/[slug]/page.tsx`
- Modify: `tests/content.test.ts`, `tests/pages.test.ts`, `tests/design-rules.test.ts` (copy list)

**Interfaces:**
- Produces:
  - `type DocSection = { heading: string; paragraphs: string[]; list?: string[] }`
  - `type Guide = { slug: string; title: string; short: string; summary: string; sections: DocSection[]; checklist: string[] }`
  - `GUIDES: Guide[]`
  - `guideBySlug(slug: string): Guide | undefined`
  - `DocSections({ sections }: { sections: DocSection[] })` renders an h2, the paragraphs and an optional `<ul>` for each section.

- [ ] **Step 1: Write the failing tests**

```ts
it("has the four guides", () => {
  expect(GUIDES.map((g) => g.slug)).toEqual(["above-the-fold", "headlines", "calls-to-action", "social-proof"]);
  expect(GUIDES.map((g) => g.title)).toEqual([
    "The first screen", "Headlines that say what you do", "Calls to action people click", "Social proof that earns trust",
  ]);
  expect(GUIDES.map((g) => g.short)).toEqual(["The first screen", "Headlines", "Calls to action", "Social proof"]);
  for (const g of GUIDES) {
    expect(g.sections.length).toBeGreaterThanOrEqual(3);
    expect(g.checklist.length).toBeGreaterThanOrEqual(5);
    expect(g.checklist.length).toBeLessThanOrEqual(7);
    expect(JSON.stringify(g).split(/\s+/).length).toBeGreaterThanOrEqual(450);
  }
});
it("makes no claims it cannot back", () => {
  expect(JSON.stringify(GUIDES)).not.toMatch(/\d\s?%|studies show|research shows|according to|\bproven\b/i);
});
```

In `tests/pages.test.ts`, add `["app/guides/page.tsx", "Guides — BrutalRoast"]` to `PAGES`, plus:

```ts
it("builds one page per guide", () => {
  const src = read("app/guides/[slug]/page.tsx");
  expect(src).toContain("generateStaticParams");
  expect(src).toContain("notFound()");
});
```

- [ ] **Step 2: Run the tests and confirm they fail**

Run: `npx vitest run tests/content.test.ts tests/pages.test.ts`. Expected: FAIL.

- [ ] **Step 3: Write `lib/guides.ts`**
  - Follow spec §7.5: about 600–900 words per guide, 3–5 sections, a checklist of 5–7 items.
  - General practice only.
  - Any before and after example uses a made-up product and says so.

- [ ] **Step 4: Build `components/doc-sections.tsx` and the two routes**
  - **`/guides`:** h1 "Guides.", a lead, four `card` links (title and summary) pointing to `/guides/[slug]`, and a "Roast my page" CTA.
  - **`/guides/[slug]`:**
    - `generateStaticParams` from `GUIDES`.
    - `generateMetadata` with title `` `${g.title} — Guides — BrutalRoast` `` and description `g.summary`.
    - `notFound()` for an unknown slug.
    - Body: h1, the summary as the lead, `<DocSections>`, an h2 "Checklist" with a list, then the CTA and a `link-more` "All guides".

- [ ] **Step 5: Extend the copy scan**

Add `"lib/guides.ts"` to the copy array in `design-rules`.

- [ ] **Step 6: Run the tests**

Run: `npm test`. Expected: all PASS.

- [ ] **Step 7: Checkpoint.** Make no commit. Open `/guides` and one guide at 375px. The reading column should hold, lists should be readable, and `/guides/nope` should return 404.

### Task 4: Privacy, Terms, What's new

**Files:**
- Create: `lib/legal.ts`, `lib/changelog.ts`, `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/changelog/page.tsx`
- Modify: `tests/content.test.ts`, `tests/pages.test.ts`, `tests/design-rules.test.ts` (copy list)

**Interfaces:**
- Consumes: `DocSection`, `DocSections` (Task 3).
- Produces:
  - `LEGAL_UPDATED = "2026-12-07"`
  - `PRIVACY: DocSection[]`
  - `TERMS: DocSection[]`
  - `type ChangelogEntry = { date: string; items: string[] }`
  - `CHANGELOG: ChangelogEntry[]`, newest first.

- [ ] **Step 1: Write the failing tests**

```ts
it("privacy describes what the code does, with no contact yet", () => {
  expect(PRIVACY.map((s) => s.heading)).toEqual([
    "What we collect", "How we use it", "Services that process it", "What is public",
    "Cookies", "How long we keep it", "Your choices", "Changes",
  ]);
  const text = JSON.stringify(PRIVACY);
  for (const name of ["Supabase", "Microlink", "Gemini", "Vercel", "Lemon Squeezy"]) expect(text).toContain(name);
  expect(text).not.toMatch(/@|\d+\s+days/);
});
it("terms have no contact section yet", () => {
  expect(TERMS.map((s) => s.heading)).toEqual([
    "Using BrutalRoast", "Your account", "Fair use", "Reports are opinions", "Your content",
    "Shared links", "Payments", "Changes to the service", "Changes to these terms",
  ]);
});
it("lists changes newest first", () => {
  const dates = CHANGELOG.map((e) => e.date);
  expect(dates[0]).toBe("2026-12-07");
  expect(dates.at(-1)).toBe("2026-12-02");
  expect([...dates].sort().reverse()).toEqual(dates);
  expect(new Set(dates).size).toBe(dates.length);
  for (const e of CHANGELOG) expect(e.items.length).toBeGreaterThan(0);
});
```

Add the remaining pages to `PAGES`: `["app/privacy/page.tsx", "Privacy — BrutalRoast"]`, `["app/terms/page.tsx", "Terms — BrutalRoast"]`, `["app/changelog/page.tsx", "What's new — BrutalRoast"]`.

- [ ] **Step 2: Run the tests and confirm they fail**

Run: `npx vitest run tests/content.test.ts tests/pages.test.ts`. Expected: FAIL.

- [ ] **Step 3: Write `lib/legal.ts`**
  - Use spec §7.6–7.8 in plain language.
  - **"Your choices"** says plainly that there is no self-serve way yet to delete an account or roasts.
  - **"How long we keep it"** says plainly that nothing deletes them automatically today.

- [ ] **Step 4: Write `lib/changelog.ts`**
  - Spec §7.9: user-facing items only.
  - Before writing each line, check it against `git log --date=short --pretty='%ad %s' feature/site-pages-nav`.

- [ ] **Step 5: Build the three pages**
  - **`/privacy` and `/terms`:** h1, then "Last updated 7 December 2026", then `<DocSections>`.
    - The date is formatted from `LEGAL_UPDATED` with `en-GB` long format in UTC and wrapped in `<time dateTime>`.
  - **`/changelog`:** h1 "What's new.", then one `<section>` per entry: a `<time>` heading and a list.

- [ ] **Step 6: Extend the copy scan**

Add `"lib/legal.ts"` and `"lib/changelog.ts"` to the copy array in `design-rules`.

- [ ] **Step 7: Run the tests**

Run: `npm test`. Expected: all PASS.

- [ ] **Step 8: Checkpoint.** Make no commit. Open the three pages in light and dark mode.

### Task 5: Navigation data and Apple-style footer

**Files:**
- Create: `lib/site-nav.ts`, `tests/site-nav.test.ts`
- Modify: `components/site-footer.tsx`, `tests/design-rules.test.ts` (copy list)

**Interfaces:**
- Consumes: `GUIDES` (Task 3); `MODELS`, `VENDORS`, `liveModel()` (`lib/models.ts`).
- Produces:
  - `type NavLink = { label: string; href: string; note?: string }`
  - `type NavGroup = { heading: string; size: "large" | "small"; links: NavLink[] }`
  - `type NavMenu = { label: string; groups: NavGroup[] }`
  - `type FooterColumn = { heading: string; links: NavLink[] }`
  - `HEADER_MENUS: NavMenu[]`, `HEADER_LINKS: NavLink[]`, `FOOTER_COLUMNS: FooterColumn[]`, `LEGAL_LINKS: NavLink[]`
- Client files import these types with `import type` only.
- The contents match the spec §8 table exactly.

- [ ] **Step 1: Write the failing tests in `tests/site-nav.test.ts`**

```ts
const ALL = [
  ...HEADER_MENUS.flatMap((m) => m.groups.flatMap((g) => g.links)),
  ...HEADER_LINKS, ...FOOTER_COLUMNS.flatMap((c) => c.links), ...LEGAL_LINKS,
];
it("every link opens a real page", () => {
  for (const l of ALL) expect(resolves(l.href), l.href).toBe(true);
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
  expect(group("Flagship models").links.map((l) => l.href))
    .toEqual(MODELS.filter((m) => m.kind === "Flagship").map((m) => `/models/${m.slug}`));
  expect(models.groups[0].links).toContainEqual({ label: liveModel().name, href: `/models/${liveModel().slug}`, note: "Live" });
});
it("has four footer columns and two legal links", () => {
  expect(FOOTER_COLUMNS.map((c) => c.heading)).toEqual(["Product", "Learn", "Models", "AI labs"]);
  expect(LEGAL_LINKS.map((l) => l.href)).toEqual(["/privacy", "/terms"]);
});
```

`resolves(href)` is a helper defined inside the test file:
- Split the href into path and hash.
- `/` maps to `app/page.tsx`.
- Dynamic paths check membership: `/models/x` needs `x` in `MODELS` slugs, `/vendors/x` needs `x` in `VENDORS` ids, `/guides/x` needs `x` in `GUIDES` slugs.
- Any other path needs `app${path}/page.tsx` to exist.
- A hash needs some `.tsx` file under `app/` or `components/` to contain `id="<hash>"`.

- [ ] **Step 2: Run the test and confirm it fails**

Run: `npx vitest run tests/site-nav.test.ts`. Expected: FAIL, cannot resolve `@/lib/site-nav`.

- [ ] **Step 3: Write `lib/site-nav.ts`**
  - Copy the spec §8 table.
  - Derive labs and flagships from `lib/models.ts`, and guides from `GUIDES`, where the link label is `short`.

- [ ] **Step 4: Rewrite `components/site-footer.tsx`** (server component, no JS)
  - **Shell:** `bg-bg2`, 12px text, headings semibold `text-fg`, links `text-fg2`, hover `text-fg underline`.
  - **md and up:** a grid of 4 columns, links `min-h-7`.
  - **Below md:** one `<details>` per column.
    - `<summary>` is `min-h-11`, with a `ChevronDown` that rotates on `group-open` (no rotation with `motion-reduce`).
    - Links are `min-h-11`.
    - Two renderings toggled with `md:hidden` / `hidden md:grid`. That is my call: `::details-content` support is uneven.
  - **Bottom row:** a `border-t border-line` line, then "© BrutalRoast", the `LEGAL_LINKS`, and "AI feedback is an opinion. Test your changes."

- [ ] **Step 5: Extend the copy scan**

Add `"lib/site-nav.ts"` to the copy array in `design-rules`.

- [ ] **Step 6: Run the tests**

Run: `npm test`. Expected: all PASS.

- [ ] **Step 7: Checkpoint.** Make no commit. Check the footer at 1280px (4 columns) and 375px (accordions open and close with Enter and Space), in light and dark mode.

### Task 6: Full-width header, flyouts and mobile menu

**Files:**
- Create: `components/header/desktop-menu.tsx`, `components/header/mobile-menu.tsx`, `tests/header.test.ts`
- Modify: `app/globals.css` (glass section, `--header-space`), `components/site-header.tsx`, `components/site-header-frame.tsx`, `components/auth/account-status.tsx` (`headerLink` text becomes `text-[0.8125rem]`), `tests/design-rules.test.ts` (backdrop rule)

**Interfaces:**
- Consumes: `HEADER_MENUS`, `HEADER_LINKS` (values, in the server component) and `NavMenu`, `NavLink` (types) from Task 5.
- Produces:
  - `SiteHeaderFrame({ logo, menus, links, accountHeader, accountMenu }: { logo: ReactNode; menus: NavMenu[]; links: NavLink[]; accountHeader: ReactNode; accountMenu: ReactNode })`
  - `DesktopMenu({ menus, links, anchor }: { menus: NavMenu[]; links: NavLink[]; anchor: RefObject<HTMLDivElement | null> })`
  - `MobileMenu({ open, onClose, menus, links, account }: { open: boolean; onClose: () => void; menus: NavMenu[]; links: NavLink[]; account: ReactNode })`. The frame refocuses its hamburger inside `onClose`.

- [ ] **Step 1: Write the failing tests**

`tests/header.test.ts`:

```ts
it("uses a 48px bar and a matching header space", () => {
  expect(read("app/globals.css")).toMatch(/--header-space:\s*3rem/);
  expect(read("components/site-header-frame.tsx")).toContain("h-12");
});
it("keeps blur off the <header> element itself", () => {
  expect(read("components/site-header-frame.tsx").match(/<header[^>]*>/)![0]).not.toMatch(/glass-/);
});
it("switches to the desktop menu at 768px everywhere", () => {
  const src = read("components/site-header-frame.tsx") + read("components/header/mobile-menu.tsx");
  expect(src).toContain("(min-width: 768px)");
  expect(src).not.toContain("(min-width: 640px)");
});
it("has renamed the capsule", () => {
  for (const f of ["app/globals.css", "components/site-header-frame.tsx", "components/header/desktop-menu.tsx"])
    expect(read(f)).not.toContain("glass-capsule");
});
```

`design-rules`: rename the test to "uses backdrop-filter only on the header bar and its curtain".
- First strip every `.glass-bar {…}` and `.glass-curtain {…}` block, including those inside `@supports` and `@media`.
- Then strip the now-empty `@supports not ((backdrop-filter…)) { }` wrapper.
- Then assert that no `backdrop-filter:`, `backdrop-blur` or `backdropFilter` is left. Other files stay at zero uses.

- [ ] **Step 2: Run the tests and confirm they fail**

Run: `npx vitest run tests/header.test.ts tests/design-rules.test.ts`. Expected: FAIL.

- [ ] **Step 3: Update `app/globals.css`**
  - **Header space:** `--header-space: 3rem`.
  - **Glass variables:**
    - Light: `--glass-bg: rgb(250 250 252 / 0.8)`, `--glass-fallback: rgb(250 250 252 / 0.96)`, `--glass-opaque: #fafafc`, `--glass-curtain: rgb(232 232 237 / 0.4)`.
    - Dark: `rgb(22 22 23 / 0.8)`, `rgb(22 22 23 / 0.96)`, `#161617`, `rgb(0 0 0 / 0.4)`.
    - Remove `--glass-border`, `--glass-highlight` and `--glass-shadow` once nothing uses them.
  - **`.glass-bar`:** `background: var(--glass-bg)`, `blur(20px) saturate(180%)` with the `-webkit-` prefix, no border and no shadow.
    - Fallbacks: `@supports not` uses `--glass-fallback`. `prefers-reduced-transparency: reduce` uses `--glass-opaque` with no filter. `prefers-contrast: more` uses `--glass-opaque`, no filter and `border-bottom: 1px solid var(--color-fg2)`.
  - **`.glass-curtain`:** `background: var(--glass-curtain)`, `blur(20px)`. With reduced transparency: `--glass-opaque` and no filter.

- [ ] **Step 4: Rebuild `site-header.tsx` and `site-header-frame.tsx`**
  - **`site-header.tsx`:** passes `menus={HEADER_MENUS}`, `links={HEADER_LINKS}`, and the two `AccountStatus` variants in `Suspense` (the existing fallbacks).
  - **Frame layout:** `<header className="sticky top-0 z-40">`, then `<div ref={barRef} className="glass-bar">`, then the `h-12` container. Inside it:
    - the logo;
    - `<DesktopMenu>` (`hidden md:flex`);
    - a right cluster (`hidden md:flex`) with `accountHeader` and the "Roast my page" `btn-primary`;
    - the hamburger (`md:hidden`, `size-11`).
  - **CTA:** visually `min-h-8 px-3.5 text-[0.8125rem]`, with its hit area extended to at least 44px through a `::before` inset.
  - **Mobile menu:** `<MobileMenu>` is a sibling of the bar, inside `<header>`.
  - **Kept from today:** the `onBlur` close rule.

- [ ] **Step 5: Implement `DesktopMenu` with Base UI `NavigationMenu`**
  - **Before starting:** read the part `.d.ts` files in `node_modules/@base-ui/react/navigation-menu/` to confirm the data attributes.
  - **Root:** `aria-label="Main"`, `delay={100}`, `closeDelay={150}`.
  - **List:** one `Item` per menu, each holding a `Trigger` and a `Content`. Then one `Item` per `links` entry holding a `NavigationMenu.Link`.
  - **Trigger:**
    - 13px, `text-fg/80`, `min-h-11 px-3`.
    - The open state is `text-fg`.
    - A `ChevronDown` (aria-hidden) rotates when open, with no rotation under `motion-reduce`.
  - **Portal contents:**
    - `Backdrop className="glass-curtain fixed inset-x-0 bottom-0 top-[var(--header-space)] z-30"`.
    - `Positioner`: `anchor={anchor}`, `side="bottom"`, `align="start"`, `sideOffset={0}`, `collisionPadding={0}`, `positionMethod="fixed"`, `z-40`.
    - `Popup className="glass-bar"`:
      - Width `var(--anchor-width)`; if that variable is missing, use `100vw` with `left: 0`.
      - Height `var(--popup-height)`, with a `transition-[height] duration-[240ms]` that `motion-reduce` turns off.
    - `Viewport` inside the Popup.
  - **Content layout:**
    - The container is `max-w-[64rem] pt-10 pb-14`, laid out as `grid-cols-[1.4fr_1fr_1fr]`.
    - Group headings: `text-xs text-fg2`.
    - Large links: `text-2xl font-semibold`.
    - Small links: `text-[0.8125rem] font-semibold min-h-8`.
    - `note` renders as `<span className="text-xs font-normal text-fg2">`.
  - **Every link:** `NavigationMenu.Link render={<Link href=… />} closeOnClick`, with `active={pathname === href}` from `usePathname()`.

- [ ] **Step 6: Implement `MobileMenu`**
  - **Render:** nothing when closed. When open: `fixed inset-0 overflow-y-auto bg-bg px-8 pt-20 pb-12 md:hidden`.
  - **Level 1:**
    - One `button` per menu: headline 28–32px, `min-h-14`, `ChevronRight`.
    - Then the `links`, then the "Roast my page" `btn-primary`, then the `account` slot.
  - **Level 2:**
    - A "Back" `button` (`min-h-11`, `ChevronLeft`) and an `h2` with the section label.
    - Groups: headings 13px `text-fg2`, links `text-lg min-h-11`, with `note` as `text-fg2`.
  - **Focus:**
    - On open, focus the first level-1 item.
    - When a section opens, focus Back.
    - Back returns focus to that section's button.
    - Escape calls `onClose`.
  - **Behaviour:**
    - Lock body overflow while open.
    - `matchMedia("(min-width: 768px)")` change calls `onClose`.
    - The level switch slides over 200ms with `motion-safe` only.

- [ ] **Step 7: Run the tests, then the Review Focus checks**

Run: `npm test`. Expected: all PASS.

Then, in the in-app browser at `http://localhost:3000`:

1. **Touch:** at 900px with touch emulation, tapping "Models" opens the panel and the URL stays the same. Tapping the curtain closes it.
2. **Pointer travel:** move from Roast to Models. The panel swaps its contents and stays open. Moving down into the panel keeps it open.
3. **Keyboard:**
   - Tab to Models, Enter opens, Tab lands on "All models", Escape closes, and `document.activeElement` is the Models trigger.
   - At 375px: the hamburger opens the menu, Models then Back returns focus to the Models button, and Escape closes and focuses the hamburger.
4. **Header height:**
   - On `/` at 1280px and 375px, scroll through the zoom. The card top never sits under the 48px bar.
   - `/#faq` and `/how-it-works#score` scroll their heading to just below the bar.
5. **Accessibility settings:**
   - Dark mode (`resize_window colorScheme: "dark"`): text in the bar and the panel is readable.
   - In the CSS rules, the reduced-transparency and contrast media blocks apply opaque backgrounds.

- [ ] **Step 8: Checkpoint.** Make no commit.

### Task 7: Final checks and hand-off

**Files:** none new.

- [ ] **Step 1: Run the full browser pass**
  - Visit all 11 new pages plus `/`, `/models`, `/vendors` and one model page.
  - Check at 1280px, 800px and 375px, in light and dark mode.
  - The console should show no errors other than the known missing Supabase environment keys.

- [ ] **Step 2: Run lint, tests and build**

Run: `npm run lint && npm test && npm run build`. Expected:
- lint: no errors.
- tests: all PASS.
- build: succeeds, and lists `/how-it-works`, `/pricing`, `/faq`, `/guides`, `/guides/[slug]`, `/privacy`, `/terms` and `/changelog`.

If the build fails on stale `.next/dev/types`, delete `.next/dev` and rebuild.

- [ ] **Step 3: Hand off to the user**
  - Report what was built and what could not be verified.
  - Ask before committing and opening the PR.
  - The PR uses base `feature/dark-mode`. Its body includes:
    - the tracker notice for `globals.css`;
    - a note that the legal pages need review before payments;
    - a note that a contact address must be added before payments.
  - The commit includes this plan and the spec.
