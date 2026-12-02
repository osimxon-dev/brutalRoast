<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# BrutalRoast AI — loyiha qoidalari

- Papka tuzilishi: `app/`, `components/`, `lib/`, `app/api/`
- `lib/types.ts` ni faqat o'zgartirish kerak bo'lganda, alohida PR bilan o'zgartiring va tracker'da e'lon qiling
- Bitta vazifa — bitta branch (`feature/...`) — bitta PR. `main` himoyalangan
- `.env*` fayllarni commit qilmang (`.env.example` mumkin)
- Pullik matn (`paid_solution`) faqat `is_paid=true` bo'lganda API javobida bo'lishi kerak
- PR ochishdan oldin `npm run build` va `npm run lint` o'tishi kerak
- Umumiy fayllar (o'zgartirishdan oldin tracker'da e'lon qiling): `lib/types.ts`, migratsiyalar, `package.json`, `.env.example`, `app/layout.tsx`, `globals.css`
