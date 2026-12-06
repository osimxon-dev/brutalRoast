# Light Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the "red pen" look with the light, Apple-style system from the spec on every page except `/roast/[id]`, and build the homepage's one pinned "zoom into the report" scroll moment.

**Architecture:** New tokens live in `app/globals.css` (`@theme inline`). Old token and class names stay as aliases pointing at the new palette so `/roast/[id]` keeps working untouched. The header is a server component with a client menu island and a glass capsule. The homepage hero is one client component: a tall section with a sticky stage, driven by `useScrollProgress` and a pure, tested timeline function that turns `p` into CSS variables (transform/opacity only).

**Tech Stack:** Next.js 16.4 App Router (cacheComponents), React 19, Tailwind v4, TypeScript, Vitest, `next/font/google` (Inter), lucide-react.

**Spec:** `docs/superpowers/specs/2026-12-06-light-redesign-design.md`

## Global Constraints

- Palette, nothing else: `bg #ffffff`, `bg2 #f5f5f7`, `fg #1d1d1f`, `fg2 #6e6e73`, `line #d2d2d7`, `accent #ff3b30` (big score numbers and error marks only), `accent-text #d70015` (small red text), `link #0066cc`.
- No old values anywhere in `app/`, `components/`, `lib/`: `#f1ece1 #e7e0d0 #faf7f1 #cdc3af #15130f #47433b #6b655a #e2311b #b5240f #c4261a` (and their `rgb()` triplets). `viewport.themeColor = "#ffffff"`.
- Old names stay as aliases: `ink→fg`, `paper→bg`, `card2/surface→bg2`, `brand→accent`, `brand-deep/brand-light→accent-text`, `danger→accent-text`, `fg3→fg2`, `line→line`. Classes `hand`, `kicker`, `paper-ruled`, `link-draw`, `display`, `display-tight`, `card-ink`, `btn-ink` stay, neutral (no handwriting, no ruled paper, no tilt, no hard shadow). `--font-mono: ui-monospace, SFMono-Regular, Menlo, monospace`.
- Font: `-apple-system, BlinkMacSystemFont, "SF Pro Text", var(--font-inter), "Helvetica Neue", sans-serif`. Inter `latin` only. Archivo, Caveat, JetBrains Mono removed. Headings 600, letter-spacing −0.03em to −0.045em, line-height 1.05. Body 17px / 1.47.
- Buttons: capsule (`rounded-full`), primary black with white text; secondary is a link ("Learn more ›"). Cards: `bg2`, ~28px radius, no shadow, no border. Section spacing 120–160px on desktop.
- No gradients (no `gradient`, `bg-linear`, `bg-radial`, `bg-conic` outside `app/roast/[id]` and `components/roast`). No glow, purple, emoji labels, uppercase tracked labels, pulsing, tilt, or scroll hijacking. No animation library.
- `backdrop-filter` only on the header capsule: `rgb(255 255 255 / 0.55)`, `blur(16px) saturate(180%)`, `1px solid rgb(255 255 255 / 0.7)`, `inset 0 1px 0 rgb(255 255 255 / 0.9), 0 8px 28px rgb(0 0 0 / 0.10)`. `@supports not` fallback `rgb(255 255 255 / 0.92)`.
- WCAG AA, full keyboard use, visible focus. `prefers-reduced-motion`: no sticky, everything visible and static.
- Copy: English, short, one idea per sentence, no "!", emoji, "revolutionary", "AI-powered", "unlock your potential", no "No signup". Numeric claims only if verified. The $5 plan says "Coming soon" with a disabled button (D4).
- `paid_solution` (including `actionable_fixes[].area`) never appears in the repo's landing data or the DOM.
- Don't touch: API routes, server `lib/` code and its tests, auth/payment/AI logic, `app/roast/[id]/*` (one exception: hex values in `opengraph-image.tsx`, user-approved), `components/roast/*`, `package.json`.
- Every commit: `npm run lint`, `npm test`, `npm run build` all green.

## Review Focus

1. **Keyboard focus on invisible elements in the pinned stage.** Tabbing into the hero form after it faded, or to "Unlock the full fix" before it appears, must bring that element into view. Owned by Task 2, browser check.
2. **Short viewports** (1366×650, 375×667, landscape phone). The full-size card is taller than the stage, so its content must shift up as it is revealed and not be clipped. Owned by Task 2: `contentShift` in the timeline test plus a browser check at 375×667.
3. **Reduced motion and no JavaScript.** The whole report is visible, nothing is sticky, and there's no 300svh empty gap. Owned by Task 2, browser check with emulated `prefers-reduced-motion`.
4. **`/roast/[id]` under the new header and tokens.** The capsule must not cover its first line, and its buttons, score and text must stay visible. Owned by Task 1, screenshot of a real roast.
5. **Signed-in header.** A long email must not overflow the capsule at 640–1024px, and the menu must show "Signed in as …". Owned by Task 1. The email is truncated with `max-w` and only shown at `lg`; check in code review, because local auth can't sign in (no publishable key in `.env.local`).

---

### Task 1: Tokens, font, glass header, footer

**Files:**
- Modify: `app/globals.css` (full rewrite of tokens/base/components; legacy-only classes recolored, deleted in Task 5)
- Modify: `app/layout.tsx` (Inter, `themeColor`, metadata copy)
- Modify: `components/site-header.tsx` (server), Create: `components/site-header-menu.tsx` (client)
- Modify: `components/auth/account-status.tsx` (add `variant`)
- Modify: `components/logo.tsx`, `components/site-footer.tsx`, `components/ui/button.tsx`
- Modify: `app/roast/[id]/opengraph-image.tsx` (6 hex values only)
- Test: `tests/design-tokens.test.ts`

**Interfaces:**
- Produces: CSS classes `.glass-capsule`, `.btn-primary` (= `.btn-ink`), `.card` (= `.card-ink`), `.link-more`; tokens `bg bg2 fg fg2 line accent accent-text link`; CSS var `--header-space` (flow height of the header, 4.75rem).
- Produces: `AccountStatus({ variant }: { variant?: "page" | "header" | "menu" })`, an async server component; callers wrap it in `<Suspense>`.
- Produces: `SiteHeaderMenu({ account }: { account: React.ReactNode })`, a client component (mobile button and full-screen panel).
- `SiteHeader()` / `SiteFooter()` keep zero props (used by `/roast/[id]`).

- [ ] **Step 1: Write the failing test** `tests/design-tokens.test.ts`
  - `it("has no old palette values in app, components, lib")`: walk `app components lib` (`.ts .tsx .css`) and expect no match for `/f1ece1|e7e0d0|faf7f1|cdc3af|15130f|47433b|6b655a|e2311b|b5240f|c4261a/i` or the triplets `241 236 225`, `21 19 15`, `226 49 27`.
  - `it("defines the spec palette")`: `globals.css` contains `--color-bg: #ffffff`, `--color-bg2: #f5f5f7`, `--color-fg: #1d1d1f`, `--color-fg2: #6e6e73`, `--color-line: #d2d2d7`, `--color-accent: #ff3b30`, `--color-accent-text: #d70015`, `--color-link: #0066cc`.
  - `it("sets themeColor to white")`: `app/layout.tsx` contains `themeColor: "#ffffff"`.
- [ ] **Step 2:** `npx vitest run tests/design-tokens.test.ts`. Expect FAIL (old values present).
- [ ] **Step 3: Implement.**
  - globals: drop the paper-noise `body::before`.
  - shadcn `:root` vars move to the new palette: `--accent` → `#f5f5f7`, `--color-accent` is `#ff3b30` directly, `--radius: 0.75rem`.
  - Focus is `outline: 2px solid var(--color-link); outline-offset: 3px`.
  - Smooth anchor scrolling only under `prefers-reduced-motion: no-preference`.
  - Header: `<header class="sticky top-3 z-40 pointer-events-none px-3 mt-3">` holds the capsule (`pointer-events-auto`, h-[52px], max-w-[1024px], `rounded-full`). Desktop nav (`sm:flex`): Models, Pricing (`/#pricing`), `<Suspense fallback={<SignInLink/>}><AccountStatus variant="header"/></Suspense>`, and the black "Roast my page" link to `/roast`. Mobile: `SiteHeaderMenu`.
  - Menu: `aria-expanded`/`aria-controls`. On open, focus the first link and lock body scroll. Esc closes and returns focus to the button. A click on the panel background or outside the header closes it, and so does focus leaving the header. The panel is `fixed inset-0`, white, z below the capsule.
  - Footer: `bg2`, two link columns (Product: Roast my page, How it works, Pricing, FAQ; Models: All models, AI labs) and the line "© BrutalRoast". No wordmark, no `$5` claim.
- [ ] **Step 4:** Run the test (PASS), then `npm run lint && npm test && npm run build`.
- [ ] **Step 5: Commit** `feat(design): light tokens, Inter, glass header and footer`

### Task 2: Homepage (hero + pinned zoom, how it works, pricing, closing)

**Files:**
- Create: `lib/landing-example.ts`, `lib/report-zoom.ts`
- Create: `components/landing/example-report.tsx`, `components/landing/how-it-works.tsx`, `components/landing/closing.tsx`
- Rewrite: `components/landing/hero.tsx` (client, pinned), `components/landing/pricing.tsx`, `components/landing/faq.tsx`
- Modify: `components/landing/roast-form.tsx` (look only; logic, `buildRoastBody`, errors and `models` prop unchanged; `tone` prop removed), `app/page.tsx` (5 sections)
- Modify: `app/globals.css` (`.zoom*` block)
- Test: `tests/landing-example.test.ts`, `tests/report-zoom.test.ts`

**Interfaces:**
- Produces: `LANDING_EXAMPLE: LandingExample` where `type LandingExample = Pick<RoastPublic, "score" | "score_label" | "savage_summary" | "free_points"> & { host: string; sample: true }`.
- Produces: `zoomFrame(p: number, o: { minScale: number; score: number }): ZoomFrame`, with
  `type ZoomFrame = { grow; heroOpacity; heroY; cardScale; scoreOpacity; scoreValue; points: [number, number, number]; lockedOpacity; contentShift }`. All are 0..1 except `heroY` (px, ≤ 0), `cardScale`, and `scoreValue` (0..score, one decimal).
- Consumes: `useScrollProgress(ref, cb, "pin")` from `lib/use-scroll-progress.ts`; `liveModel`, `MODELS`, `VENDORS` from `lib/models.ts`.

- [ ] **Step 1: Write failing tests.**
  - `landing-example.test.ts`:
    - `sample === true`.
    - Keys are exactly `host, score, score_label, savage_summary, free_points, sample`; there is no `paid_solution`.
    - `free_points.length === 3`, each with non-empty `title` and `roast`.
    - `1 <= score <= 10` and `Number.isInteger(score * 10)`.
    - The serialized object does not match `/actionable_fixes|rewritten_hero|value_props/`.
  - `report-zoom.test.ts`, with minScale 0.62 and score 4.2:
    - `p=0`: `cardScale 0.62`, `heroOpacity 1`, `scoreOpacity 0`, `scoreValue 0`, `points [0,0,0]`, `lockedOpacity 0`, `contentShift 0`.
    - `p=0.35`: `cardScale 1`, `heroOpacity 0`, `grow 1`.
    - `p=0.55`: `scoreValue 4.2`, `scoreOpacity 1`, `points[0] 0`.
    - `p=0.80`: `points [1,1,1]`, `lockedOpacity 0`.
    - `p=1`: `lockedOpacity 1`, `contentShift 1`.
    - Monotonic: for p stepping 0→1 by 0.01, `cardScale`, `scoreValue`, every `points[i]` and `lockedOpacity` never decrease.
    - Out-of-range p (−1, 2) is clamped.
- [ ] **Step 2:** Run both. FAIL (modules missing).
- [ ] **Step 3: Implement the timeline.**
  - `grow = easeOut(ramp(p, 0, .35))`.
  - `heroOpacity = 1 − ramp(p, 0, .3)`; `heroY = −48 × grow`.
  - `scoreOpacity = ramp(p, .35, .45)`; `scoreValue = round1(score × easeOut(ramp(p, .35, .55)))`.
  - `points[i] = ramp(p, .55 + .08i, .64 + .08i)`.
  - `lockedOpacity = ramp(p, .80, .92)`; `contentShift = ramp(p, .45, 1)`.
- [ ] **Step 4: Implement the hero.**
  - Element tree, in this order: `<section class="zoom">` → `.zoom-stage` (sticky) → `.zoom-hero`, then `.zoom-card` holding `<ExampleReport/>`.
  - Hero copy:
    - h1 "Every reason people leave."
    - Sub "Paste a URL. Get a score out of 10 and the exact fix."
    - `<RoastForm/>`.
    - "See an example ›" (href `#example`; in motion mode, smooth-scroll to p≈0.9).
  - JS on each frame:
    - Write `--p`, `--hero-o`, `--hero-y`, `--card-y`, `--card-s`, `--score-o`, `--pt-0..2`, `--lock-o`.
    - Write the score counters `--si`/`--sd` (integer and tenth).
    - `card-y = −lift × grow − overflow × contentShift`, where `lift` = the card's layout top minus `finalTop` and `overflow = max(0, cardHeight − (stageH − finalTop − 24))`. Measure on resize.
  - `minScale` is read from CSS var `--zoom-s0`: 0.85, or 0.62 at ≥768px. Section height is 220svh, or 300svh at ≥768px.
  - Motion CSS only under `@media (prefers-reduced-motion: no-preference)`. A `<noscript><style>` restores the static layout.
  - Focus: `focusin` in the hero copy when p > .05 scrolls to the section top. `focusin` in the card when p < .92 scrolls to the end of the pin.
  - The score's visible digits are CSS generated content (`content: counter(si) "." counter(sd) / ""`). The real score is stable sr-only text. No `aria-hidden` on card content.
- [ ] **Step 5: Implement `ExampleReport`.**
  - Visible "Example" label and `host`.
  - Score (accent, large), `score_label`, summary.
  - Three points, each with an accent ✕ mark (lucide `X`).
  - Locked block "The full fix": "Rewritten hero", "3 value props", "7 fixes", each with `line`-colored bars, plus a link "Unlock the full fix ›" to `#pricing`.
- [ ] **Step 6: Other sections.**
  - `HowItWorks` (`#how`): 1 Paste / 2 Read / 3 Fix.
  - `Pricing` (`#pricing`):
    - Free $0: score, verdict, 3 problems; "Roast my page" → `/roast`; "Free account required".
    - Full fix $5: everything in Free plus rewritten hero, 3 value props, 7 fixes with exact copy. A "Coming soon" pill and a disabled "Coming soon" button.
  - `Closing`: the models line ("Roasts are written by {live.name}. We track {MODELS.length} models from {VENDORS.length} labs." + "Compare models ›"), the `Faq` (`#faq`), and the final CTA with `<RoastForm/>`.
  - `Faq`: 6 native `<details>/<summary>` items:
    - Free?
    - Why an account? (5 roasts an hour, 20 a day, from `lib/rate-limit.ts`)
    - What will $5 include? (not available yet)
    - Which pages? (public only)
    - Which model?
    - How accurate?
- [ ] **Step 7:** `npm run lint && npm test && npm run build`. Then start `next start` and check in Chrome at 375/768/1440:
  - the pin and zoom;
  - the glass header over content;
  - the mobile menu (Esc);
  - tab order and Review Focus 1–3;
  - reduced motion (emulated).

  Fix anything that's off.
- [ ] **Step 8: Commit** `feat(home): five-section light homepage with pinned report zoom`

### Task 3: `/roast`, `/login`, `/signup`

**Files:** Modify `app/roast/page.tsx`, `app/login/page.tsx`, `app/signup/page.tsx`, `components/auth/auth-form.tsx`.
- [ ] **Step 1:** `/roast`:
  - Centered layout. h1 "Paste your URL."; sub "Public pages only. The roast is free."
  - `RoastForm models={selectableModels()}`, then `AccountStatus` (page variant).
  - A 3-item "What happens next" list with no $5 claim. No `InkTrail`, no `paper-ruled`.
- [ ] **Step 2:** Auth pages: one centered `bg2` card with `rounded-[28px]`.
  - Inputs: white, `border-line`, `rounded-xl`, h-12.
  - Buttons: capsules (Google = outline, submit = primary).
  - Error: `text-accent-text`. Notice: `bg`.
- [ ] **Step 3:** `npm run lint && npm test && npm run build`. Screenshot 375/1440 and check the forms are reachable by keyboard.
- [ ] **Step 4: Commit** `feat(design): light roast, login and signup pages`

### Task 4: Models, vendors, not-found

**Files:** Modify `app/models/page.tsx`, `app/models/[slug]/page.tsx`, `app/vendors/page.tsx`, `app/vendors/[vendor]/page.tsx`, `components/models/explorer.tsx`, `components/models/parts.tsx`. Create `app/not-found.tsx`.
- [ ] **Step 1:** Lists sit inside `bg2` rounded cards with `line` dividers. Filter chips are capsule toggle buttons (`aria-pressed`; active = `bg-fg text-bg`).
  - `VendorMark` is a circle.
  - `StatusDot`: live = `fg` dot + "Powers roasts", other = `line` dot. No colors outside the palette.
- [ ] **Step 2:** `app/not-found.tsx` (server, no client imports beyond header/footer):
  - h1 "This page doesn't exist."
  - Sub "Check the address, or start from the homepage."
  - Primary "Go home" and link "Roast my page ›".
- [ ] **Step 3:** `npm run lint && npm test && npm run build`. Screenshot `/models`, one model, `/vendors`, one vendor, `/nope`.
- [ ] **Step 4: Commit** `feat(design): light models, vendors and 404 pages`

### Task 5: Remove old components and CSS

**Files:**
- Delete: `components/landing/{roast-marquee,autopsy,headline-test,sins,scroll-stamp,ink-trail,grade-card,terminal-demo,peek-block,final-cta,models-teaser}.tsx` and `components/footer-wordmark.tsx` (all listed in spec §11).
- Modify: `app/globals.css` (drop `grid-ink`, `grid-paper`, `receipt-edge`, `btn-paper`, `btn-red`, `scroll-progress`, `hscroll*`, the `enter-*` classes and their keyframes; keep the aliases used by `/roast/[id]`)
- Test: `tests/design-rules.test.ts`

- [ ] **Step 1: Write failing test** `tests/design-rules.test.ts`:
  - No `/gradient|bg-linear|bg-radial|bg-conic/` in `app/` or `components/`, except under `app/roast/[id]` and `components/roast`.
  - `backdrop-filter` / `backdrop-blur` appear only in `app/globals.css`, inside the `.glass-capsule` rules.
  - No `/No signup|AI-powered|revolutionary|unlock your potential/i` and no `\p{Extended_Pictographic}` in `app/`, `components/` or `lib/landing-example.ts`.
  - No import of a deleted component remains.
- [ ] **Step 2:** Run it: FAIL (legacy CSS and components still present).
- [ ] **Step 3:** Delete the files and CSS listed above.
- [ ] **Step 4:** `npm run lint && npm test && npm run build`, plus both greps from the prompt (expect empty).
- [ ] **Step 5: Commit** `chore(design): remove red-pen components and CSS`

### Task 6: Verification and PR

- [ ] After screenshots (375, 768, 1440) of all pages including `/roast/<real id>` and the 404. Commit before/after PNGs under `docs/superpowers/screenshots/`.
- [ ] Lighthouse mobile on `/` against `next start`: Performance ≥ 90, Accessibility ≥ 95. Record the numbers.
- [ ] Keyboard pass (tab order, menu Esc, FAQ) and reduced-motion pass (static, all visible).
- [ ] Final greps; then push and open ONE PR to `main`. The body covers:
  - the changes, screenshots, Lighthouse numbers and grep output;
  - the shared files touched (`globals.css`, `app/layout.tsx`), with the tracker/Bilolxon notice text;
  - the OG hex exception;
  - that the example report is a temporary sample;
  - the local env notes.

  Do not merge.
