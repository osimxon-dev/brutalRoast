# BrutalRoast AI

Paste a landing page URL, get a brutally honest AI roast: a score out of 10, a savage summary and three roasted problems for free. A paid **Fix Blueprint** ($5 per roast) adds a rewritten hero, three value propositions and seven fixes with exact copy.

> Status: live at https://brutalroast.vercel.app. Sign-in, roast creation, result pages, the landing page and the AI models directory work. Payments (Polar checkout, signed webhook and paywall unlock) are built and stay off until the Polar keys are set; the site then shows "Coming soon".

## How it works

1. `POST /api/roast` requires a signed-in user, validates the URL (SSRF-safe), returns the user's own roast of the same URL from the last 24 hours if there is one, applies per-user and per-IP rate limits, scrapes it with Microlink (screenshot, meta, text), asks Gemini for a structured roast, validates it with zod and stores it in Supabase.
2. The browser is redirected to `/roast/[id]`, which reads the result through `GET /api/roast/[id]`.
3. The free part of a report is public to anyone with the link. `paid_solution` is only returned when `is_paid = true` and the viewer owns the roast.

## Stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS 4, shadcn/ui, Lucide
- Supabase (Postgres with service-role access from the server only; Auth with email/password and Google)
- Microlink (screenshots and page text), Google Gemini (`gemini-3.5-flash-lite`)
- zod for input and AI output validation
- Vitest for unit tests

## Getting started

Requires Node.js 22+ and npm.

```bash
npm install
```

Copy `.env.example` to `.env.local` and fill it in:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
MICROLINK_API_KEY=
GEMINI_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

| Variable | Used for |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key for sign-up, login, Google OAuth and session refresh in `proxy.ts`. Without it auth is off and roasting returns 401 |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side database access. Never expose it to the client |
| `MICROLINK_API_KEY` | Screenshot and text scraping |
| `GEMINI_API_KEY` | Roast generation |
| `NEXT_PUBLIC_APP_URL` | Absolute URLs for metadata and social previews |

Create the database schema by running every file in `supabase/migrations/` in order (`0001_roasts.sql` through `0004_roast_user_id.sql`) in the Supabase SQL editor (or with the Supabase CLI).

For Google sign-in, enable the Google provider in Supabase Auth and add `<NEXT_PUBLIC_APP_URL>/auth/callback` to the allowed redirect URLs.

```bash
npm run dev
```

Open http://localhost:3000. The landing page is at `/`, the roast form at `/roast`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint |
| `npm test` | Vitest unit tests |

Run `npm run build`, `npm run lint` and `npm test` before opening a pull request.

## Project structure

```
app/
  page.tsx                 Landing page
  roast/page.tsx           URL form
  roast/[id]/              Result page, OG image, not-found
  login/, signup/          Auth pages
  auth/                    Server actions and OAuth/email callback
  models/, vendors/        AI models directory
  sitemap.ts               Sitemap
  api/roast/route.ts       POST: create a roast
  api/roast/[id]/route.ts  GET: read a roast
  api/roast/[id]/checkout/ POST: open a Polar checkout for the owner
  api/webhook/polar/       POST: signed Polar webhook (order.paid, order.refunded)
components/
  landing/                 Landing sections
  auth/, models/           Auth forms, models directory parts
  ui/                      shadcn/ui components
proxy.ts                   Refreshes the Supabase session on each request
lib/
  types.ts                 Shared contract (RoastAIData, RoastPublic)
  schemas.ts               zod schema for AI output
  gemini.ts                Gemini call, retry, validation
  microlink.ts             Scraping
  validate-url.ts          URL validation and SSRF protection
  prompts/roast-system.ts  System instruction
  roast-results.ts         Reads a roast, gates paid_solution
  polar-config.ts          Polar keys, sandbox or production, paymentsEnabled()
  polar.ts                 Creates the checkout session
  paywall.ts               Picks the paywall state of a report
  persist-roast.ts         Saves a roast with retry and error_log fallback
  rate-limit.ts            Per-user and per-IP limits
  moderation.ts            Flags unsafe AI output
  models.ts                AI models directory data
  supabase/server.ts       Service-role client
  supabase/auth-server.ts  Auth client and current user
supabase/migrations/       SQL migrations
```

## Payments (Polar)

The full fix is a one-time $5 per roast, sold by Polar as the reseller. Payments are off until all of these are set:

| Variable | Value |
|---|---|
| `POLAR_ACCESS_TOKEN` | Organization access token |
| `POLAR_WEBHOOK_SECRET` | Secret of the webhook endpoint |
| `POLAR_PRODUCT_ID` | ID of the one-time product |
| `POLAR_SERVER` | `sandbox` (default) or `production` |

- Create the product as a one-time $5, tax-inclusive price. Set a public support email in Polar: replies to the order email, which carry refund requests, go there.
- Webhook URL: `<site>/api/webhook/polar`, format Raw, events `order.paid` and `order.refunded`. Only the signed webhook unlocks a roast; a full refund locks it again.
- A production deployment takes payments only with `POLAR_SERVER=production`. Put production keys only in Vercel's Production environment and sandbox keys in Preview.
- Test in the Polar sandbox on a preview deployment first. Redeploy after changing keys: the pricing page is static and reads them at build time.

## Contributing

Read `AGENTS.md` first. In short:

- One task, one `feature/...` branch, one pull request. `main` is protected.
- Do not commit `.env*` files.
- Change `lib/types.ts` only in a separate pull request and announce it.
- Never return `paid_solution` unless `is_paid` is true.

## Roadmap

- [x] URL validation with SSRF protection
- [x] Scrape, Gemini roast, Supabase storage
- [x] Landing page and result pages with social previews
- [x] Polar checkout and signed webhook
- [x] Paywall and unlocked Fix Blueprint
- [x] Sign-in (email and Google)
- [x] Rate limiting and 24-hour result caching
- [x] Production deploy
