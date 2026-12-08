# BrutalRoast — yangi sahifalar, butun kenglikdagi header va katta footer

Sana: 2026-12-07. Branch: `feature/site-pages-nav` (`feature/dark-mode` ustidan; PR #48 → #49 → shu PR zanjiri). Holat: foydalanuvchi sahifalar ro'yxatini tasdiqladi ("Ha, shular"). 15-bo'limdagi bitta savol ochiq. Bu hujjat `2026-12-06-light-redesign-design.md` ni almashtirmaydi, uni davom ettiradi.

## 1. Maqsad va sabab

Foydalanuvchi so'rovi (so'zma-so'z):

- "headerni dumaloq kapsula emas oddiy header qilamiz va pagelani linkiga borsa rasmdagidek box pastga tushib har xil linklar yoki boshqa narsalar bo'lishi kerak" (rasm: apple.com'dagi iPhone menyusi: chapda katta havolalar, yonida kulrang sarlavha ostida mayda havolalar ustunlari, och kulrang fon).
- "va footerni ham kattalashtir ozgina pagelar xolos, va pagelarni kopaytirishing kerak".

Sabab: sayt apple.com uslubiga o'tkazilmoqda (PR #47–#49). Apple'ning menyusi va footeri juda ko'p sahifaga havola beradi, bizda esa 9 ta sahifa bor, shuning uchun menyu va footer bo'sh ko'rinadi. Yangi sahifalar menyu va footerni **haqiqiy mazmun** bilan to'ldiradi. Maxfiylik va shartlar sahifalari to'lov (LemonSqueezy, `brutalroast-ish-reja.md`) ishga tushishidan oldin baribir kerak.

## 2. Maqsadlar

- 11 ta yangi sahifa (7-bo'lim): `/how-it-works`, `/pricing`, `/faq`, `/guides` va 4 ta qo'llanma, `/privacy`, `/terms`, `/changelog`.
- Header: suzuvchi kapsula o'rniga butun kenglikdagi oddiy panel. "Roast", "Learn", "Models" ustida apple.com'dagidek pastga tushadigan butun kenglikdagi quti. "Pricing" oddiy havola.
- Telefonda: to'liq ekranli menyu, bo'limga kirib-chiqish (drill-down) bilan.
- Footer: apple.com'dagidek ustunlar (Product, Learn, Models, AI labs) va pastki qator.
- Hamma havolalar bitta manbadan (`lib/site-nav.ts`). O'lik havolani test ushlaydi.

## 3. Maqsad emas (bu ishga kirmaydi)

- About va Contact sahifalari: ular uchun egasi haqida haqiqiy ma'lumot kerak, foydalanuvchi bermadi.
- Backend, API, auth, to'lov, DB, migratsiyalar, `lib/types.ts`, `package.json`, `app/layout.tsx`.
- `components/roast/*` (Bilolxonning to'lov branchi).
- Header'da qidiruv, `sitemap.xml`, blog yoki CMS, ko'p tillilik.
- Bosh sahifa bo'limlarining matni. Faqat to'liq sahifalarga havola qo'shiladi (12-bo'lim).

## 4. Anti-maqsadlar (texnik jihatdan ishlasa ham muvaffaqiyatsizlik)

- To'ldirish uchun sahifa: lorem ipsum, "tez orada" sahifasi, o'ylab topilgan statistika, tadqiqot, mijoz, iqtibos, logotip, haqiqiy kompaniya misollari.
- Kod qilmaydigan narsani va'da qiladigan huquqiy matn (masalan "30 kundan keyin o'chiramiz": bunday kod yo'q).
- Faqat sichqoncha bilan ochiladigan menyu. Planshetda (touch) yoki klaviaturada ochilmasa, bu muvaffaqiyatsizlik.
- Sichqoncha bo'limlar orasida yurganda yopilib-ochilib miltillaydigan quti.
- Header qatlamidan tashqarida shisha yoki blur.
- Hype so'zlar va emoji (mavjud test).

## 5. Cheklovlar

- AGENTS.md: bitta vazifa, bitta branch, bitta PR. PR'dan oldin `npm run build` va `npm run lint` o'tadi. `globals.css` umumiy fayl: PR tavsifida tracker e'loni.
- Next.js 16.4: Next'ga oid kod yozishdan oldin `node_modules/next/dist/docs/` dagi tegishli sahifa o'qiladi (`generateStaticParams`, `generateMetadata`, `PageProps`, `cacheComponents`).
- `cacheComponents`: `AccountStatus` cookie o'qiydi va `<Suspense>` ichida qoladi (hozirgi naqsh).
- Dizayn testlari (`tests/design-rules.test.ts`): gradient yo'q; `backdrop-filter` faqat header shisha sinflarida; hype so'z va emoji yo'q. Skan yangi `lib/` matn fayllarini ham qamraydi (13-bo'lim).
- Faqat mavjud tokenlar (`bg`, `bg2`, `bg3`, `fg`, `fg2`, `line`, `accent`, `accent-text`, `link`), yorug' va qorong'i rejimda.
- Apple HIG:
  - Tegish nishoni 44px. Desktop qutisidagi mayda havolalar kamida 32px.
  - Matn kontrasti 4.5:1.
  - Reduced motion yoqilsa, animatsiya bo'lmaydi.
  - Reduced transparency va increased contrast yoqilsa, panel shaffof bo'lmaydi.
- Maxfiylik va shartlar matni kod qiladigan narsaga mos bo'ladi (7.8-bo'limdagi tekshirilgan faktlar).
- PR bazasi `feature/dark-mode`, #48 va #49 merge bo'lguncha.
- `origin/bilolxon` (Lemon Squeezy to'lovi, hali merge bo'lmagan) ham `components/landing/faq.tsx` va `pricing.tsx` ga tegadi.
  - #47 bu fayllarni allaqachon to'liq qayta yozgan, shuning uchun konflikt baribir bor.
  - Shunga qaramay refactor kichik qilinadi: `Faq` va `Pricing` eksport nomlari, `id="faq"` va `id="pricing"` saqlanadi, eski `/#faq` va `/#pricing` havolalari ishlashda davom etadi.

## 6. Yondashuvlar

Foydalanuvchi "qanday qilish"ni menga qoldirdi, shuning uchun quyidagi tanlovlar mening qarorim.

**Header menyusi**

- **A. Base UI `NavigationMenu`** (`@base-ui/react` 1.9, allaqachon o'rnatilgan). **Tanlandi.**
  - Hover kechikishi, klaviatura (strelkalar, Escape, fokusning qaytishi) va aria tayyor keladi.
  - Butun kenglik: `Positioner` ning `anchor` i header paneli bo'ladi, `Popup` eni `var(--anchor-width)`.
  - `Portal` body'ga chiqadi, shuning uchun `backdrop-filter` "containing block" tuzog'i yo'q.
  - Narxi: bo'lim nomi (`Trigger`) havola emas, tugma bo'ladi. Bosilganda quti ochiladi (planshetda ham), sahifaning o'ziga qutidagi birinchi havola olib boradi.
- **B. Qo'lda (React state).** apple.com kabi nomni havola qilib, alohida klaviatura tugmasi qo'shish mumkin bo'lardi. Lekin ~200 qator fokus, hover va klaviatura mantig'ini o'zimiz yozib, test qilishimiz kerak bo'lardi.
- **C. Faqat CSS** (`:hover`, `:focus-within`). Escape, hover kechikishi va touch yo'q. Rad etildi.

**Sahifalar**

- **A. TSX sahifalar, matnlar `lib/` dagi tiplangan ma'lumot fayllarida** (`lib/models.ts` kabi). **Tanlandi.** Yangi kutubxona kerak emas.
- **B. MDX** (`@next/mdx`). Yozish qulay, lekin `package.json` va `next.config` o'zgaradi (umumiy fayllar).
- **C. CMS.** Bu hajm uchun ortiqcha.

**Havolalar manbai:** bitta `lib/site-nav.ts` (header, mobil menyu, footer). **Tanlandi.** Har komponentda alohida massiv bo'lsa, ular vaqt o'tib bir-biridan farq qilib qoladi.

**Changelog:** git tarixidan qo'lda yozilgan `lib/changelog.ts`. **Tanlandi.** Build vaqtida `git log` ishlamaydi: Vercel sayoz (shallow) clone qiladi.

## 7. Yangi sahifalar

Hamma sahifalar uchun umumiy:

- Tuzilish: `SiteHeader` + `<main id="main" className="flex-1">` + `SiteFooter` (hozirgi naqsh, *mening tanlovim*). Har sahifada `metadata` bo'ladi: title `"<Nom> — BrutalRoast"` (`/models` dagi kabi) va description.
- O'qiladigan sahifalar (`/faq`, `/guides/*`, `/privacy`, `/terms`, `/changelog`) matn ustuni taxminan `42rem`. `/how-it-works` va `/pricing` 64rem to'rida.
- Faqat mavjud sinflar ishlatiladi: `headline`, `card`, `btn-primary`, `link-more`. Matnlar ingliz tilida, sayt ovozida: qisqa, aniq, mubolag'asiz.

### 7.1 `/how-it-works` — "How a roast works."

- **Lead:** sahifa manzili beriladi, model uni birinchi marta kirgan odamdek ko'radi va avval nimani tuzatish kerakligini aytadi.
- **4 qadam.** Raqamli ro'yxat, chunki bu haqiqiy ketma-ketlik:
  1. **Paste an address.** Istalgan ochiq sahifa; bepul akkaunt kerak.
  2. **We capture the page.** Microlink sahifani ochadi, skrinshot oladi, title, description va matnni qaytaradi.
  3. **The model reads it.** `liveModel().name` (bugun Gemini 3.5 Flash-Lite) skrinshotga qaraydi va matnni o'qiydi.
  4. **You get the report.** 10 ballik baho, qisqa hukm, avval tuzatiladigan 3 ta muammo va ulashish mumkin bo'lgan havola.
- **"What the model looks at".** Builder `lib/prompts/roast-system.ts` ni o'qib, faqat prompt haqiqatan so'raydigan narsani yozadi. To'liq tuzatish ro'yxatidagi 7 ta soha (Above the Fold, Social Proof, Pricing, CTA, Copy, Trust, Navigation) promptdan olinadi, har biriga bitta oddiy gap.
- **`id="score"` "What the score means".** Baho 1.0 dan 10.0 gacha, bitta kasr xona bilan. Modelga "ko'p sahifa 3 dan 6 gacha oladi" deyilgan, shuning uchun 5 yomon baho emas. Statistikali o'ylab topilgan oraliqlar yozilmaydi.
- **"Limits".**
  - Faqat ochiq sahifalar: login ortidagi sahifa, localhost va ichki tarmoq manzillari ishlamaydi.
  - Akkaunt boshiga soatiga 5 ta, kuniga 20 ta roast.
  - Hisobot bu fikr, o'zgarishni sinab ko'ring.
- **CTA:** "Roast my page" → `/roast`.

### 7.2 `/pricing` — "Pricing."

- **Tarif kartalari.** Bosh sahifadagi kartalar (Free $0, Full fix $5 "Coming soon") umumiy komponentga ko'chiriladi, masalan `components/pricing-plans.tsx`. Bosh sahifa ham, `/pricing` ham shu kartalarni ishlatadi.
- **Karta id'lari** `plan-free` va `plan-full` saqlanadi, chunki header `/pricing#plan-free` ga havola beradi.
- **"Questions about pricing".** `lib/faq.ts` dagi Payments guruhi.
- **Pastda** `/faq` ga havola.

### 7.3 `/faq` — "Questions and answers."

- **Ma'lumot.** Savollar `lib/faq.ts` da, 4 guruhda: The roast, Account and limits, Privacy, Payments.
- **Bosh sahifa.** Bosh sahifadagi FAQ hozirgi 6 ta savolni shu tartibda ko'rsatadi (`home: true` belgisi, *mening tanlovim*) va "All questions" havolasini oladi.
- **Mavjud 6 ta savol va javob** so'zma-so'z qoladi.
- **Yangi savollar.** Javob faqat 7.8 dagi faktlardan:
  - **Who can see my report?** Havolasi bor har kim. Qidiruv tizimlaridan hisobotlarni indekslamaslik so'raladi (`robots: { index: false }`) va ochiq ro'yxati yo'q.
  - **Can I sign in with Google?** Ha.
  - **What do you store?** Manzil, skrinshot havolasi, hisobot, vaqt va akkaunt. `/privacy` ga havola.
  - **Can I delete my roasts?** Javob 15-bo'limdagi savolga bog'liq.
  - **When can I buy the full fix?** To'lov hali ishlamaydi. Ishga tushganda Pricing sahifasida aytiladi.
- **Ko'rinishi.** `<details>` akkordeon (hozirgi `Faq` naqshi).

### 7.4 `/guides` — "Guides."

- **Lead:** roast birinchi ko'radigan qismlar bo'yicha qisqa qo'llanmalar.
- **4 ta karta:** sarlavha va bir qatorli izoh, `/guides/[slug]` ga olib boradi.
- **Pastda:** "Roast my page".

### 7.5 `/guides/[slug]` — 4 ta qo'llanma

**Marshrut:** sahifalar `generateStaticParams` bilan `lib/guides.ts` dan yaratiladi. Noma'lum slug bo'lsa, `notFound()`. Title va description `generateMetadata` dan.

| slug | Sarlavha | Mazmuni |
|---|---|---|
| `above-the-fold` | The first screen | Scroll qilishdan oldin nima tushunilishi kerak: bu nima, kim uchun, keyingi qadam qaysi. |
| `headlines` | Headlines that say what you do | Aqllilikdan oldin aniqlik; aniq natija; tushuntirishni subheadline qiladi. |
| `calls-to-action` | Calls to action people click | Bitta asosiy harakat; fe'l va natijadan iborat yorliq; joylashuv; to'siqlar. |
| `social-proof` | Social proof that earns trust | Faqat haqiqiy isbot; aniq tafsilot; u qo'llab-quvvatlaydigan da'voga yaqin; soxta logotip yo'q. |

**Har bir qo'llanmaning tuzilishi:**
- h1 va lead.
- 3–5 ta h2 bo'lim, ichida paragraf va ro'yxat.
- Ixtiyoriy "before and after" misoli. U o'ylab topilgan mahsulot haqida bo'ladi va bu ochiq aytiladi.
- "Checklist" (5–7 band).
- "Roast my page" CTA.

**Hajmi va manbasi:** har biri ~600–900 so'z. Faqat umumiy amaliyot yoziladi: raqam, tadqiqot va haqiqiy kompaniya nomi bo'lmaydi.

**Ma'lumot shakli:**

```ts
{ slug, title, summary, sections: { heading, paragraphs: string[], list?: string[] }[], checklist: string[] }
```

### 7.6 `/privacy` — "Privacy."

- **Sana:** "Last updated 7 December 2026."
- **Bo'limlar:** What we collect · How we use it · Services that process it · What is public · Cookies · How long we keep it · Your choices · Changes · Contact.
- **Manba:** hammasi 7.8 dan olinadi.
- **To'lov:** "When payments go live, Lemon Squeezy will process them and this page will be updated." Provayder nomi `origin/bilolxon` da tasdiqlangan: `lib/lemonsqueezy.ts`.
- **Uslub:** oddiy til. Kod bajarmaydigan va'da yozilmaydi.

### 7.7 `/terms` — "Terms."

- **Sana:** "Last updated 7 December 2026."
- **Bo'limlar:**
  - Using BrutalRoast.
  - Your account.
  - Fair use: limitlar; avtomatik ommaviy foydalanish yo'q; xizmatga hujum yo'q; faqat ochiq sahifalar.
  - Reports are opinions.
  - Your content: sahifa sizniki, hisobotdan erkin foydalanasiz.
  - Shared links.
  - Payments: hali ishlamaydi. Shartlar, jumladan pulni qaytarish, birinchi sotuvdan oldin qo'shiladi.
  - Changes to the service.
  - Changes to these terms.
  - Contact.
- **Yozilmaydi:** o'ylab topilgan yuridik shaxs va qaysi davlat qonuni amal qilishi.
- **PR tavsifida** shunday deyiladi: huquqiy sahifalar to'lov ishga tushishidan oldin mutaxassis tomonidan ko'rib chiqilishi kerak.

### 7.8 Maxfiylik uchun faktlar (kodda 2026-12-07 da tekshirilgan)

- **Akkaunt:** Supabase Auth.
  - Email va parol bilan kirish mumkin. Parolni biz saqlamaymiz, Supabase uning hash'ini saqlaydi.
  - Google orqali kirganda Google email va asosiy profilni beradi.
- **Roast yozuvi** (`roasts`): `url`, `screenshot_url` (Microlink'dagi havola), `score`, `ai_data` (hisobot), `is_paid`, `flagged`, `user_id`, `created_at`.
- **Microlink:** yuborilgan sahifani ochadi, skrinshot oladi, title, description va matnni qaytaradi.
- **Google Gemini API:** skrinshot va sahifa matnini oladi, hisobotni yozadi.
- **Moderatsiya:** haqorat yoki nafrat so'zi bor hisobot yashiriladi (`flagged`).
- **Limit** (`rate_limits`): akkaunt id yoki IP'ning hash'langan kaliti va hisoblagich. IP ochiq saqlanmaydi.
- **Xato logi** (`error_log`): request id, tur, url, xabar va payload. Saqlash muvaffaqiyatsiz bo'lsa, hisobot tiklash uchun shu yerda qoladi.
- **Loglar:** Vercel so'rov loglari, Gemini va Microlink chaqiriqlari uchun `[metric]` qatorlari.
- **Hisobot sahifasi:** havola orqali ochiq, `robots: { index: false }`.
- **Cookie:** faqat Supabase'ning kirish cookie'lari. Analitika paketi yo'q (`package.json` va `app/layout.tsx` tekshirildi).
- **O'chirish:** roast yoki akkauntni avtomatik o'chiradigan kod yo'q.
- **To'lov:** hali ishlamaydi. LemonSqueezy rejalashtirilgan.

### 7.9 `/changelog` — "What's new."

- **Ma'lumot:** `lib/changelog.ts`, shakli `{ date, items: string[] }[]`, eng yangisi tepada.
- **Faqat foydalanuvchi sezadigan o'zgarishlar** yoziladi: refactor, test va chore yozilmaydi.
- **Yozuvlar `git log` dan.** Builder har qatorni yozishdan oldin tarix bilan solishtiradi:
  - **2 Dec:** birinchi versiya: manzil, baho va tuzatishlar, ulashiladigan hisobot.
  - **4 Dec:** email yoki Google bilan akkaunt; roast uchun bepul akkaunt; limitlar.
  - **5 Dec:** Gemini 3.5 Flash-Lite; ishonchliroq skrinshotlar.
  - **6 Dec:** `/roast` da model tanlash; modellar katalogi; yorug' dizayn.
  - **7 Dec:** natija sahifasining yangi ko'rinishi; tizimga ergashadigan qorong'i rejim; shu PR'dagi yangi sahifalar va menyu.

## 8. Havolalar ma'lumoti (`lib/site-nav.ts`)

- **Faqat serverda ishlatiladi.** U `lib/models.ts` ni import qiladi va faqat server komponentlaridan chaqiriladi, shuning uchun modellar matni klient bundle'iga tushmaydi. Klient header oddiy `{ label, href, note? }` massivlarini prop orqali oladi.
- **Tiplar:**
  - `NavLink { label; href; note? }`. `note` masalan "Live": belgi faqat rang bilan emas, matn bilan beriladi.
  - `NavGroup { heading; size: "large" | "small"; links }`.
  - `NavMenu { label; groups }`.
- **Eksportlar:** `HEADER_MENUS`, `HEADER_LINKS`, `FOOTER_COLUMNS`, `LEGAL_LINKS`.

Header qutilari:

```
Roast ▾
  Roast a page (large)   Plans                         Help
  Roast my page          Pricing          /pricing     FAQ          /faq
  How it works           Free roast       #plan-free   Privacy      /privacy
  See an example (/#example)  Full fix    #plan-full   What's new   /changelog

Learn ▾
  Guides (large)         Before you roast
  All guides             How it works
  The first screen       What the score means  /how-it-works#score
  Headlines              FAQ
  Calls to action
  Social proof

Models ▾
  Explore models (large)            By lab                Flagship models
  All models        /models         10 ta lab             kind === "Flagship" (7 ta)
  AI labs           /vendors        /vendors/{id}         /models/{slug}
  Gemini 3.5 Flash-Lite  "Live"     (liveModel())

Pricing → /pricing (quti yo'q)
```

Footer ustunlari:

| Ustun | Havolalar |
|---|---|
| Product | Roast my page, How it works, Pricing, FAQ, What's new |
| Learn | All guides va 4 ta qo'llanma |
| Models | All models, live model ("Live"), 7 ta flagship |
| AI labs | All labs va 10 ta lab |

Pastki qator: © BrutalRoast · Privacy · Terms · "AI feedback is an opinion. Test your changes."

## 9. Header (md, 768px va undan keng)

- **Tuzilish:** `<header className="sticky top-0 z-40">` ichida `div.glass-bar` (butun kenglik), uning ichida `max-w-[64rem] px-5 sm:px-6 h-12` konteyner:
  - chapda logo;
  - o'rtada `NavigationMenu` (Roast, Learn, Models trigger'lari va Pricing havolasi);
  - o'ngda `AccountStatus` (`Suspense` ichida) va CTA.
- **`<header>` ning o'zida `backdrop-filter` bo'lmaydi.** Aks holda fixed mobil menyu header ichida qolib ketadi.
- **Balandlik:**
  - Panel 48px (`h-12`).
  - `--header-space: 3rem`. Bu qiymat `scroll-padding-top`, `.zoom`, `.zoom-stage` va `hero.tsx` dagi o'lchovga ta'sir qiladi, shuning uchun bosh sahifa kattalashishi brauzerda 1280px va 375px da tekshiriladi.
- **Matn:**
  - Menyu bandlari 13px (`0.8125rem`), rangi `text-fg/80`. Hover'da va ochiqligida `text-fg`.
  - Trigger yonida `ChevronDown` (aria-hidden). Ochilganda u buriladi, reduced motion'da burilmaydi.
- **CTA:** `btn-primary`, ko'rinishi 32px pill, 13px matn. Bosiladigan joy kamida 44px (padding yoki psevdo-element orqali).
- **Shisha:** `.glass-capsule` nomi `.glass-bar` ga o'zgaradi (CSS va testda).
  - Qiymatlar apple.com'dagidek: yorug'da `rgb(250 250 252 / 0.8)`, qorong'ida `rgb(22 22 23 / 0.8)`, `blur(20px) saturate(180%)`.
  - Fallback'lar: `@supports not`, `prefers-reduced-transparency` va `prefers-contrast: more` da panel shaffof bo'lmaydi. Kontrast rejimida pastki chiziq `fg2` rangida.
  - Tinch holatda chegara ham, soya ham yo'q.
- **Quti (Base UI):**
  - `Root`. Taxminiy qiymatlar `delay` ~100ms va `closeDelay` ~150ms, builder sozlaydi.
  - `List > Item > Trigger + Content`. Pricing ham shu `List` ichida, lekin `Item` ichida faqat `NavigationMenu.Link` bo'ladi, `Trigger` bo'lmaydi.
  - `Portal > Positioner`. Sozlamalar: `anchor` = panel ref, `side="bottom"`, `align="start"`, `sideOffset={0}`, `collisionPadding={0}`, `positionMethod="fixed"`.
  - `Popup.glass-bar`. Eni `var(--anchor-width)`, balandligi `var(--popup-height)`. Balandlik ~240ms animatsiya bilan o'zgaradi, reduced motion'da animatsiya yo'q.
  - Agar `NavigationMenu` `--anchor-width` ni bermasa, en `100vw` bo'ladi va `left: 0` qo'yiladi (builder qarori).
  - `Viewport`.
- **Parda (`Backdrop`).** Panel ostida, fixed. Yengil parda va blur, sinfi `.glass-curtain`.
  - Yorug'da `rgb(232 232 237 / 0.4)`, qorong'ida `rgb(0 0 0 / 0.4)`.
  - Reduced transparency yoqilganda blur o'chadi, parda shaffof bo'lmaydi.
- **Qutining ichi:**
  - Konteyner `max-w-[64rem]`, `pt-10 pb-14`. Avval katta guruh (kengroq ustun), keyin kichik guruhlar.
  - Guruh sarlavhasi 12px, `text-fg2`.
  - Katta havolalar 24px semibold `text-fg`.
  - Mayda havolalar 13px semibold, `min-h-8`.
- **Havolalar:** `NavigationMenu.Link` `render={<Link …/>}` va `closeOnClick` bilan. Joriy sahifaga `aria-current="page"` qo'yish (`usePathname`) builder qarori, tavsiya qilinadi.
- **Xatti-harakat:**
  - Hover qutini kechikish bilan ochadi.
  - Boshqa trigger'ga o'tilganda quti yopilmaydi, ichidagi mazmun almashadi.
  - Bosish yoki tegish qutini ochadi va yopadi.
  - Klaviatura: Enter, Space yoki ArrowDown ochadi, Tab qutiga kiradi, Escape yopib fokusni trigger'ga qaytaradi.
  - Pardani yoki havolani bosish qutini yopadi.

## 10. Mobil menyu (768px dan tor)

- **Panel:** chapda logo, o'ngda hamburger (44px).
- **Menyu:** `fixed inset-0 bg-bg` (hozirgi naqsh), panel ostidan boshlanadi.
  - **1-daraja:**
    - Tugmalar: Roast ›, Learn ›, Models ›.
    - Pricing havolasi, "Roast my page" va pastda akkaunt (`Suspense`, `menu` varianti).
    - Matn 28–32px, `min-h-14`.
  - **2-daraja:** "‹ Back" tugmasi (44px), bo'lim nomi (h2), guruhlar. Sarlavhalar 13px `fg2`, havolalar 17–20px, `min-h-11`.
- **Fokus:**
  - Bo'lim ochilsa, fokus "Back" ga o'tadi.
  - "Back" bosilsa, fokus bo'lim tugmasiga qaytadi.
  - Escape butun menyuni yopadi va fokusni hamburgerga qaytaradi.
- **Hozirgidek qoladi:**
  - body scroll qulfi;
  - `onBlur` mantig'i;
  - menyu `matchMedia("(min-width: 768px)")` da yopilishi (640px emas).
- **Harakat:** darajalar orasida 200ms siljish, reduced motion'da siljish yo'q.

## 11. Footer

- **Uslub:** server komponent, JS yo'q. `bg-bg2`, matn 12px `text-fg2`, sarlavhalar 12px semibold `text-fg`.
- **md va undan keng:** `max-w-[64rem]` ichida 4 ustunli to'r. Havolalar `min-h-7`, hover'da tagiga chiziladi.
- **md dan tor:** har ustun `<details>` bo'ladi.
  - `<summary>` `min-h-11` va chevron bilan, apple.com'dagi akkordeon kabi.
  - Havolalar `min-h-11`.
  - Amalga oshirish usuli builder qarori: ikki xil render yoki `::details-content`.
- **Pastki qator:** tepasida `border-line` chiziq. © BrutalRoast · Privacy · Terms · ogohlantirish.

## 12. Bosh sahifaga va natija sahifasiga qo'shimchalar (*mening tanlovim*)

- **`HowItWorks`:** `link-more` "How a roast works" → `/how-it-works`.
- **`Pricing`:** umumiy kartalar va `link-more` "Pricing details" → `/pricing`.
- **`Faq`:** `lib/faq.ts` dagi `home: true` savollar va "All questions" → `/faq`.
- **`/#pricing` havolalari:** `app/roast/[id]/report-view.tsx` va `components/landing/example-report.tsx` dagi "See what it includes" `/pricing` ga o'zgaradi.
- Boshqa joy o'zgarmaydi.

## 13. Testlar

- **`tests/site-nav.test.ts`:** `HEADER_MENUS`, `HEADER_LINKS`, `FOOTER_COLUMNS` va `LEGAL_LINKS` dagi har bir ichki href ochilishini tekshiradi:
  - Yo'l `app/**/page.tsx` ga mos keladi. Dinamik yo'llar uchun slug yoki id `MODELS`, `VENDORS` yoki `GUIDES` da bor.
  - `#hash` maqsad sahifa manbasida `id="…"` sifatida mavjud: `example`, `plan-free`, `plan-full`, `score`.
- **Qo'llanmalar:** slug'lar takrorlanmaydi; har birida title, summary, kamida 3 ta bo'lim va checklist bor.
- **`design-rules`:**
  - `backdrop-filter` testi `.glass-bar` va `.glass-curtain` bloklariga ruxsat beradi, ularning fallback'lariga ham.
  - Matn skani `lib/guides.ts`, `lib/faq.ts`, `lib/changelog.ts` va `lib/site-nav.ts` ni ham qamraydi.
- **Mavjud testlar** o'tishi kerak.

## 14. Ish tartibi va topshirish

1. **Ma'lumot va umumiy qismlar:** `lib/site-nav.ts`, `lib/faq.ts`, `lib/guides.ts`, `lib/changelog.ts`, umumiy tarif kartalari.
2. **Yangi sahifalar.**
3. **Footer.**
4. **Header va mobil menyu,** `globals.css` bilan birga.
5. **Testlar.**
6. **Shu hujjat.**

**Tekshirish:**
- Brauzerda 1280px, 800px va 375px kengliklarda, yorug' va qorong'i rejimda.
- Klaviatura yo'li: Tab, Enter, strelkalar, Escape.
- Trigger'lar orasida hover: miltillash bo'lmasligi kerak.
- Touch emulyatsiyasida tegish.
- Reduced motion.
- Bosh sahifadagi kattalashish.

**Buyruqlar:** `npm run lint`, `npm test`, `npm run build`.

**PR:**
- Baza `feature/dark-mode`.
- Tavsifda `globals.css` uchun tracker e'loni va huquqiy sahifalar ko'rib chiqilishi kerakligi haqida eslatma.
- Push va PR faqat foydalanuvchi ruxsati bilan.

## 15. Foydalanuvchi qarorlari

- **Bog'lanish manzili:** hozircha yo'q (foydalanuvchi: "Email'siz, boshlayver").
  - `/privacy` va `/terms` "Contact" bo'limisiz chiqadi.
  - `/privacy` dagi "Your choices" bo'limida faqat haqiqat yoziladi: hozir akkaunt va roast'larni o'zingiz o'chira oladigan joy yo'q.
  - FAQ'dagi "Can I delete my roasts?" savoli qo'shilmaydi.
  - PR tavsifida "to'lov ishga tushishidan oldin bog'lanish manzili qo'shilishi kerak" deb yoziladi.
- **Hujjat tasdiqlandi** (shu javob bilan, 2026-12-07).

## 16. Builder'ga qoldirilgan qarorlar

- Matnlarning aniq so'zlari (7-bo'lim rejasi doirasida), oraliqlar, hover kechikishi qiymatlari.
- Qutidagi havolalar SSR'da DOM'da qolishi (`keepMounted`). Footer baribir hamma havolani beradi.
- `aria-current` ni qo'shish.
- Mobil menyu animatsiyasi tafsilotlari.
- Footer akkordeonining amalga oshirilishi.
- Har sahifa header va footer'ni o'zi chizadimi yoki umumiy wrapper komponent bo'ladimi (route'larni ko'chirmasdan).
