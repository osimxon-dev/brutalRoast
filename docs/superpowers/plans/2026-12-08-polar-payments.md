# Polar Payments Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sell the full fix of a roast to its owner for a one-time $5 through Polar.

**Architecture:** The server creates a Polar checkout session for the roast owner. Only a signed Polar webhook flips `roasts.is_paid`. The report page picks one of six paywall states with a pure function; the paid text is rendered only for a paid owner.

**Tech Stack:** Next.js 16.4 App Router (cacheComponents), React 19, `@polar-sh/sdk` 1.6.0 (`@polar-sh/sdk/2026-10`), Supabase service client, Vitest 5 (node env), zod 4.

**Spec:** `docs/superpowers/specs/2026-12-08-polar-payments-design.md`

## Global Constraints

- Worktree `.claude/worktrees/polar-payments`, branch `feature/polar-payments`. No commit or push until the user asks; each task ends at a green checkpoint instead.
- Do not touch `lib/types.ts`, migrations, `app/layout.tsx`, `app/globals.css`. `package.json` and `.env.example` change only for the SDK and the `POLAR_*` keys.
- `paid_solution` reaches the browser only for the owner of a roast with `is_paid=true`.
- Only the signed webhook sets `is_paid`. Returning to `success_url` proves nothing.
- Payments are off (site says "Coming soon", both routes return 503) unless `POLAR_ACCESS_TOKEN`, `POLAR_WEBHOOK_SECRET`, `POLAR_PRODUCT_ID` are set, and, when `VERCEL_ENV=production`, `POLAR_SERVER=production`.
- Price is always written "$5". Copy is English, plain, no "!", no emoji, no hype words, no countdowns, no sticky sales bar, no gradients.
- No contact email on the site.
- Never log secrets, emails or payment data. Never read or print `.env*` values.
- Known limits accepted: two checkouts paid in two tabs; a retried `order.paid` delivered after a refund of the same order would re-unlock it. Both are fixed by hand.

## Review Focus

- Buyer presses Back on Polar's page: the button must not stay stuck on "Opening checkout…" (Task 5).
- An env value pasted with a trailing newline or space: payments still work (Task 1).
- Someone else opens the shared return link with `?checkout_id=`: they see the non-owner lock, not "Confirming" (Task 2).
- The webhook is late or `GET /api/roast/[id]` returns 503: the page keeps checking, then stops with the timeout message (Task 5).
- Events for another product in the same Polar organization, or a redelivered `order.paid`: no change in the database (Task 4).

---

### Task 1: Config, checkout call and dependency

**Files:**
- Modify: `package.json`, `package-lock.json`, `.env.example`, `lib/metric.ts` (add `"polar"` to `MetricFields.service`)
- Create: `lib/polar-config.ts`, `lib/polar.ts`
- Test: `tests/polar.test.ts`

**Interfaces — Produces:**
- `lib/polar-config.ts` (`server-only`):
  - `type PolarConfig = { accessToken: string; webhookSecret: string; productId: string; server: "sandbox" | "production" }`
  - `polarConfig(env: Record<string, string | undefined> = process.env): PolarConfig | null`
  - `paymentsEnabled(env = process.env): boolean`
- `lib/polar.ts` (`server-only`): `createRoastCheckout(config: PolarConfig, input: { roastId: string; userId: string; email: string | null; origin: string }): Promise<string>` returns the checkout URL.

- [ ] **Step 1: Install** — `npm ci`, then `npm install @polar-sh/sdk@1.6.0`. Expected: exit 0. An `EBADENGINE` warning is expected (SDK asks Node >=24, this machine has 22; the SDK uses no Node 24 API).
- [ ] **Step 2: Write `tests/polar.test.ts`** with `vi.mock("server-only")` and `@polar-sh/sdk/2026-10` mocked (`createPolar` captures its options and the `checkouts.create` body, returns `{ url: "https://polar.sh/checkout/x" }`):
  - `polarConfig` is `null` when any of the three keys is missing or blank.
  - server is `"sandbox"` when `POLAR_SERVER` is unset or any value but `production`.
  - values with surrounding whitespace/newline are trimmed.
  - `VERCEL_ENV: "production"` with `POLAR_SERVER` unset or `sandbox` → `null`, `paymentsEnabled` `false`; with `production` → `true`.
  - `createRoastCheckout` calls `createPolar` with `{ accessToken, environment: "sandbox", timeout: 15 }` and `create` with exactly: `products: [productId]`, `external_customer_id: userId`, `customer_email: email`, `metadata: { roast_id, user_id }`, `success_url: "<origin>/roast/<id>?checkout_id={CHECKOUT_ID}"`, `return_url: "<origin>/roast/<id>"`.
  - `email: null` → body has no `customer_email` key.
- [ ] **Step 3:** `npx vitest run tests/polar.test.ts` — Expected: FAIL (modules missing).
- [ ] **Step 4:** Implement both modules; add to `.env.example`, values empty:

```
# Payments (Polar). Leave empty to keep the "Coming soon" state.
POLAR_ACCESS_TOKEN=
POLAR_WEBHOOK_SECRET=
POLAR_PRODUCT_ID=
# sandbox (default) or production. A production deployment takes payments only with "production".
POLAR_SERVER=
```

- [ ] **Step 5:** `npx vitest run tests/polar.test.ts` — Expected: PASS.

### Task 2: Ownership and paywall state

**Files:**
- Modify: `lib/roast-results.ts`
- Create: `lib/paywall.ts`
- Test: `tests/paywall.test.ts`, `tests/roast-results.test.ts`

**Interfaces — Produces:**
- `readRoastResult` ready variant: `{ status: "ready"; roast: RoastPublic; isOwner: boolean }`. `GET /api/roast/[id]` keeps returning `result.roast` only.
- `lib/paywall.ts`: `type PaywallState = "coming-soon" | "unlock" | "confirming" | "not-owner" | "signed-out" | "unlocked"`; `paywallState(input: { enabled: boolean; signedIn: boolean; isOwner: boolean; hasSolution: boolean; returning: boolean }): PaywallState`. There is deliberately no `isPaid` input: non-owners cannot be told.

- [ ] **Step 1: Tests.** In `roast-results.test.ts`: `isOwner` is `true` for the owner, `false` for a stranger and for `null`. In `paywall.test.ts`, a table (`it.each`):

| enabled | signedIn | isOwner | hasSolution | returning | state |
|---|---|---|---|---|---|
| false | true | true | false | false | coming-soon |
| false | true | true | false | true | coming-soon |
| false | true | false | false | false | coming-soon |
| false | false | false | false | false | coming-soon |
| false | true | true | true | false | unlocked |
| true | true | true | false | false | unlock |
| true | true | true | false | true | confirming |
| true | true | true | true | false | unlocked |
| true | true | true | true | true | unlocked |
| true | true | false | false | false | not-owner |
| true | true | false | false | true | not-owner |
| true | false | false | false | false | signed-out |
| true | false | false | false | true | signed-out |

- [ ] **Step 2:** `npx vitest run tests/paywall.test.ts tests/roast-results.test.ts` — Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Same command — Expected: PASS.

### Task 3: Checkout route

**Files:**
- Create: `app/api/roast/[id]/checkout/route.ts`
- Test: `tests/checkout-route.test.ts`

**Interfaces:**
- Consumes: `polarConfig`, `createRoastCheckout`, `readRoastResult(id, userId)` with `isOwner`, `getCurrentUser`, `logMetric`.
- Produces: `POST` → `200 { url }` or `{ error }` with the status below.

- [ ] **Step 1: Tests** (mock auth, roast-results, `@/lib/polar`; real config via `vi.stubEnv`). In this order of checks:

| case | status |
|---|---|
| not configured, also `VERCEL_ENV=production` with sandbox keys | 503 |
| no user | 401 |
| id not a UUID | 400 |
| `missing` or `incomplete` | 404 |
| `isOwner: false` | 403 |
| `roast.is_paid` | 409 |
| `readRoastResult` throws | 503 |
| `createRoastCheckout` throws | 502 |
| happy path | 200 `{ url }`, called with `origin` taken from the request URL (`https://preview.example` stays preview, even with `NEXT_PUBLIC_APP_URL` set) |

  Also: no call to `createRoastCheckout` in any non-200/502 case; responses carry `Cache-Control: private, no-store`.
- [ ] **Step 2:** `npx vitest run tests/checkout-route.test.ts` — Expected: FAIL.
- [ ] **Step 3:** Implement. Log `{ service: "polar", op: "checkout", status: "ok" | "error", durationMs, roast_id }`.
- [ ] **Step 4:** Same command — Expected: PASS.

### Task 4: Webhook route

**Files:**
- Create: `app/api/webhook/polar/route.ts`
- Test: `tests/polar-webhook.test.ts`

**Interfaces:**
- Consumes: `polarConfig`, `createServiceClient`, `webhooks` from `@polar-sh/sdk/2026-10` (`validateEvent` is async; error classes `PolarWebhookVerificationError`, `PolarWebhookUnknownTypeError`, base `PolarWebhookError`), `logMetric`.

Rules:
- Body is `await request.text()`; headers are `Object.fromEntries(request.headers)`.
- Verification error → 403; unknown type → 202; other `PolarWebhookError` → 400 (check the two subclasses first).
- Only `order.paid` and `order.refunded` act. Anything else → 202, no database access.
- All must hold, else 202 "ignored": `data.product_id === config.productId`; `data.metadata.roast_id` is a UUID; `data.metadata.user_id` equals the roast row's `user_id`; `data.customer.external_id`, when present, equals it too. (Checkout metadata is copied to the order and the buyer cannot edit it.)
- `order.paid`: update `{ is_paid: true }` where `id`, `is_paid=false`, `ai_data` is not null.
- `order.refunded` is full when `data.status === "refunded" || data.refundable_amount === 0`; then update `{ is_paid: false }` where `id`, `is_paid=true`. Partial: nothing.
- Database read or write error → 500 so Polar retries.

- [ ] **Step 1: Tests.** Do not mock the SDK. Sign like Polar: headers `webhook-id`, `webhook-timestamp` (now, seconds), `webhook-signature: v1,<base64 HMAC-SHA256(utf8 secret, "${id}.${ts}.${body}")>`. Fake the Supabase client and record every `update` with its filters. Cases: not configured 503; bad signature 403; unknown type 202; signed non-JSON 400; signed `order.created` 202 without database access; paid unlocks with exactly the three filters; wrong product, missing metadata, wrong `user_id`, wrong `external_id` → no update; absent `external_id` → unlocks; refund by status and by `refundable_amount: 0` locks; partial refund → no update; read error 500; write error 500.
- [ ] **Step 2:** `npx vitest run tests/polar-webhook.test.ts` — Expected: FAIL.
- [ ] **Step 3:** Implement. Log `{ service: "polar", op: event.type, status: "unlocked" | "locked" | "ignored" | "error", durationMs, roast_id }`.
- [ ] **Step 4:** Same command — Expected: PASS. `proxy.ts` needs no change: it only refreshes sessions and never redirects.

### Task 5: Report page UI

**Files:**
- Create: `lib/wait-for-unlock.ts`, `app/roast/[id]/full-fix.tsx`, `app/roast/[id]/unlock-button.tsx`, `app/roast/[id]/confirming-payment.tsx`, `app/roast/[id]/unlocked-fix.tsx`
- Modify: `app/roast/[id]/page.tsx`, `app/roast/[id]/report-view.tsx` (locked section moves out; new prop `fullFix: React.ReactNode`), `tests/design-rules.test.ts` (delete the `PAYMENT_UI` exemption)
- Test: `tests/wait-for-unlock.test.ts`, `tests/full-fix.test.ts`

**Interfaces:**
- Consumes: `paywallState`, `PaywallState`, `paymentsEnabled`, `isOwner`.
- Produces:
  - `waitForUnlock(check: () => Promise<boolean>, options: { signal: AbortSignal; attempts?: number; intervalMs?: number }): Promise<"unlocked" | "timeout" | "aborted">`, defaults 30 attempts every 2000 ms; a rejected `check` counts as "not yet".
  - `FullFix(props: { state: PaywallState; roastId: string; solution: PaidSolution | null })`, server component.

UI, exact copy (match the approved mockup; tokens `card`, `bg-bg3`, `btn-primary`, `btn-secondary`, `link-more`):

| state | content under the "The full fix" heading |
|---|---|
| coming-soon | today's block unchanged: lock, "Coming soon" badge, "See what it includes", three titles with grey bars |
| unlock | titles with bars, button "Unlock for $5", note "One-time payment. Full refund within 14 days. Checkout by Polar." |
| not-owner | titles with bars, "Only the person who ran this roast can unlock the full fix." |
| signed-out | titles with bars, "Ran this roast? Sign in to unlock the full fix." with "Sign in" linking to `/login` |
| confirming | `role="status"` "Confirming your payment…" / "This usually takes a few seconds. The full fix opens here on its own." After timeout: "This is taking longer than usual" / "Refresh this page in a minute." and a "Refresh" button (`window.location.reload()`) |
| unlocked | "Unlocked" tag with a check; "Rewritten hero" block with "Copy hero" (headline, subheadline, button text joined by newlines); "3 value props"; "7 fixes", each area / problem / exact fix / "Copy" (copies `exact_fix`) |

- Copy buttons: success "Copied"; on clipboard failure "Select the text and copy it." (the text is on screen). Announce with `role="status"`.
- `unlock-button.tsx`: `POST /api/roast/<id>/checkout`; while pending disabled, "Opening checkout…"; 200 → `window.location.assign(url)`; 409 → `router.refresh()`; otherwise `role="alert"` with the server's `error` or "Couldn't open the checkout. Try again." Reset pending on `pageshow` with `event.persisted`.
- `confirming-payment.tsx`: `check` = `GET /api/roast/<id>` with `cache: "no-store"`, true when `ok` and `paid_solution` is non-null; on `"unlocked"` → `router.refresh()`; abort on unmount.
- `page.tsx`: take `searchParams` too and await it inside `Report`; viewer = `await getCurrentUser().catch(() => null)`; `readRoastResult(id, viewer?.id ?? null)`; `returning` = non-empty string `checkout_id`. `generateMetadata` keeps the `null` viewer.
- `unlocked-fix.tsx` starts from `components/roast/unlocked-blueprint.tsx` at commit 6e8a0e2 (no trust checklist, no gradient); credit its author with `Co-authored-by` in the commit.

- [ ] **Step 1: Tests.**
  - `wait-for-unlock.test.ts` (use `intervalMs: 0`): resolves `"unlocked"` on the first `true`; keeps going after `false` and after a rejection; `"timeout"` after exactly `attempts` calls; `"aborted"` and no further calls once the signal aborts.
  - `full-fix.test.ts` (`renderToStaticMarkup(createElement(FullFix, …))`, mock `next/navigation` and `server-only`): each state shows its copy from the table; **every non-unlocked state, even when handed a solution, contains none of its strings**; unlocked contains the hero, 3 value props and all 7 fixes.
  - In the same file, read `unlock-button.tsx` and expect `"pageshow"`.
- [ ] **Step 2:** `npx vitest run tests/wait-for-unlock.test.ts tests/full-fix.test.ts` — Expected: FAIL.
- [ ] **Step 3:** Implement; remove the exemption.
- [ ] **Step 4:** `npx vitest run tests/wait-for-unlock.test.ts tests/full-fix.test.ts tests/design-rules.test.ts` — Expected: PASS.

### Task 6: Copy and the no-invented-proof rule

**Files:**
- Modify: `lib/faq.ts`, `lib/legal.ts`, `components/pricing-plans.tsx`, `app/pricing/page.tsx`, `components/landing/pricing.tsx`, `app/roast/page.tsx`, `lib/prompts/roast-system.ts`
- Test: `tests/content.test.ts`, `tests/payment-copy.test.ts`

**Interfaces — Consumes:** `paymentsEnabled()`.

Copy true in both states:
- FAQ payments group, in order:
  1. "What does the full fix include?" (home: 3) — "A rewritten hero (headline, subheadline and button), three value propositions and seven fixes with the exact copy to paste. It costs $5, once per roast."
  2. "How do I buy the full fix?" — "Open the report of a roast you ran and choose Unlock for $5. If the report says Coming soon, payments are not open yet."
  3. "Can I get a refund?" — "Yes. Reply to the order email from Polar within 14 days of buying and we return the full $5, no questions asked. The full fix is then locked again."
  4. "Who handles the payment?" — "Polar sells the full fix as our reseller. Polar takes the card and handles tax. We never see your card details."
  5. "Do I pay anything for the free roast?" — unchanged.
- Terms "Payments", three paragraphs: "The full fix costs $5, paid once per roast. Polar sells it as our reseller and handles tax." / "If you reply to the order email from Polar within 14 days of buying, we refund the $5 in full and the full fix is locked again." / "Polar may also refund an order on its own to prevent a card dispute. The full fix is then locked again."
- Privacy list: replace the Lemon Squeezy line with "Polar handles payments. When you open the checkout, we send it your email address, your account ID and the roast ID. Polar collects the payment details; we never see your card." and change the Vercel line's end to "We also log the timing of each Gemini, Microlink and Polar call."
- `LEGAL_UPDATED = "2026-12-08"`; update the file comment.

Gated by `paymentsEnabled()` (disabled = today's text):

| place | enabled text |
|---|---|
| pricing card | no "Coming soon" badge; footer "Unlock it from the report of any roast you run. Full refund within 14 days." |
| `/pricing` intro | "The roast costs nothing. The full fix is a one-time $5 per roast." |
| home pricing subtitle | "The roast costs nothing. The full fix is $5, once per roast." |
| `/roast` third step | "The full fix, with rewritten copy, costs $5 once per roast." |

`/pricing` metadata description, both states: "The roast is free with an account. The full fix is a one-time $5 per roast."

Prompt rule, added under "Voice and rules": "- Never invent proof in paid_solution: no made-up customer names, quotes, numbers, ratings, company names or logos. Where the page needs proof it does not show, write a placeholder in square brackets such as [customer quote], [name] or [number of customers]."

- [ ] **Step 1: Tests.**
  - `content.test.ts`: home list has "What does the full fix include?"; groups contain "How do I buy the full fix?", "Can I get a refund?", "Who handles the payment?"; privacy names list has "Polar" instead of "Lemon Squeezy" (the `\d+\s+days` ban on privacy stays); FAQ and terms contain "Polar" and "14 days"; FAQ, terms and privacy contain no "Lemon Squeezy".
  - `payment-copy.test.ts`: render `PricingPlans` with the three keys stubbed and unstubbed and assert both rows above; `ROAST_SYSTEM_INSTRUCTION` contains "Never invent proof" and "[customer quote]".
- [ ] **Step 2:** `npx vitest run tests/content.test.ts tests/payment-copy.test.ts` — Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Same command plus `tests/design-rules.test.ts` — Expected: PASS.

### Task 7: README and verification

**Files:** Modify `README.md`.

- [ ] **Step 1:** Status line: payments are built and stay off until the Polar keys are set. Roadmap: "- [x] Polar checkout and signed webhook", "- [x] Paywall and unlocked Fix Blueprint". New "## Payments (Polar)": the four env vars; one-time $5 tax-inclusive product; public support email set in Polar (refund replies go there); webhook `<site>/api/webhook/polar`, format Raw, events `order.paid` and `order.refunded`; production keys only in Vercel's Production environment with `POLAR_SERVER=production`; test in sandbox first; redeploy after changing keys.
- [ ] **Step 2:** `npm test` — Expected: all pass.
- [ ] **Step 3:** `npm run lint` — Expected: no errors.
- [ ] **Step 4:** `npm run build` — Expected: success; the route list shows `/api/webhook/polar` and `/api/roast/[id]/checkout`.
- [ ] **Step 5:** Run the app without Polar keys and check a report page and `/pricing` still show "Coming soon".

Not covered here: the sandbox purchase on a preview deploy needs the team's Polar account (spec §12).
