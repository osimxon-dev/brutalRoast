# brutalRoast

## Lemon Squeezy to‘lovini sozlash

1. Lemon Squeezy’da $5 turadigan bir martalik mahsulot yarating va uning checkout havolasi, store ID hamda variant ID sini oling.
2. Quyidagi o‘zgaruvchilarni `.env.local` fayliga yoki deploy muhitiga qo‘shing.

   ```dotenv
   NEXT_PUBLIC_SUPABASE_URL=
   SUPABASE_SERVICE_ROLE_KEY=
   LEMONSQUEEZY_CHECKOUT_URL=
   LEMONSQUEEZY_STORE_ID=
   LEMONSQUEEZY_VARIANT_ID=
   LEMONSQUEEZY_WEBHOOK_SECRET=
   LEMONSQUEEZY_TEST_MODE=true
   ```

3. Lemon Squeezy’da `order_created` hodisasi uchun `https://<ilova-manzili>/api/webhook/lemonsqueezy` manzilini ro‘yxatdan o‘tkazing. Webhook imzosi uchun tanlangan maxfiy qiymatni `LEMONSQUEEZY_WEBHOOK_SECRET` ga yozing.
4. Sinov uchun Test mode checkout va webhook’dan hamda jonli ma’lumotlardan alohida Supabase loyihasidan foydalaning. Vercel Preview yoki boshqa ochiq HTTPS manzilida hisobot oching va checkout orqali sinov to‘lovini bajaring.
5. Natija yorlig‘iga qaytganda **Full Fix Blueprint** ochilishi kerak. **Copy** tugmasi sarlavha, izoh va tavsiya etilgan CTA matnini clipboard’ga nusxalaydi.

Jonli muhitda jonli checkout havolasi, variant ID va webhook maxfiy qiymatini belgilang hamda `LEMONSQUEEZY_TEST_MODE=false` qo‘ying.
# BrutalRoast AI

Paste a landing page URL, get a brutally honest AI roast: a score out of 10, a savage summary and three roasted problems for free. A paid **Fix Blueprint** ($5 per roast) adds a rewritten hero, three value propositions and seven fixes with exact copy.

> Status: early development. Roast creation, result pages and the landing page work. Payments (LemonSqueezy webhook and paywall unlock) are not implemented yet.

## How it works

1. `POST /api/roast` validates the URL (SSRF-safe), scrapes it with Microlink (screenshot, meta, text), asks Gemini for a structured roast, validates it with zod and stores it in Supabase.
2. The browser is redirected to `/roast/[id]`, which reads the result through `GET /api/roast/[id]`.
3. `paid_solution` must only ever be returned when `is_paid = true`.

## Stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS 4, shadcn/ui, Lucide
- Supabase (Postgres, service-role access from the server only)
- Microlink (screenshots and page text), Google Gemini (`gemini-2.5-flash`)
- zod for input and AI output validation

## Getting started

Requires Node.js 22+ and npm.

```bash
npm install
```

Create `.env.local` in the project root:

```bash
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
MICROLINK_API_KEY=
GEMINI_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

| Variable | Used for |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side database access. Never expose it to the client |
| `MICROLINK_API_KEY` | Screenshot and text scraping |
| `GEMINI_API_KEY` | Roast generation |
| `NEXT_PUBLIC_APP_URL` | Absolute URLs for metadata and social previews |

Create the database table by running `supabase/migrations/0001_roasts.sql` in the Supabase SQL editor (or with the Supabase CLI).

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

Run `npm run build` and `npm run lint` before opening a pull request.

## Project structure

```
app/
  page.tsx                 Landing page
  roast/page.tsx           URL form
  roast/[id]/              Result page, OG image, not-found
  api/roast/route.ts       POST: create a roast
  api/roast/[id]/route.ts  GET: read a roast
components/
  landing/                 Landing sections
  ui/                      shadcn/ui components
lib/
  types.ts                 Shared contract (RoastAIData, RoastPublic)
  schemas.ts               zod schema for AI output
  gemini.ts                Gemini call, retry, validation
  microlink.ts             Scraping
  validate-url.ts          URL validation and SSRF protection
  prompts/roast-system.ts  System instruction
  supabase/server.ts       Service-role client
supabase/migrations/       SQL migrations
```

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
- [ ] LemonSqueezy checkout and signed webhook
- [ ] Paywall and unlocked Fix Blueprint
- [ ] Rate limiting and 24-hour result caching
- [ ] Production deploy
