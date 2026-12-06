# BrutalRoast — yorug' qayta dizayn (Apple uslubida)

Sana: 2026-12-06. Branch: `feature/redesign-light`. Holat: foydalanuvchi qurishga ruxsat berdi (agent uchun prompt so'radi). 14-bo'limdagi bitta savol ochiq.

## 1. Maqsad va sabab

Sayt noldan qayta chiziladi: ko'rinish, matnlar va rasmlar. Mo'ljal apple.com: minimal, lekin ko'rgan odam "men ham shunday qilmoqchiman" deydigan sayt. Scroll effektlari va interaktivlik bo'ladi, lekin ular kam va kuchli bo'ladi.

Hozirgi "qizil ruchka" dizayni (PR #37) to'liq almashtiriladi: chiziqli qog'oz, qo'lyozma shrift, qalin qora chiziqlar, lenta, siyoh izi, muhr. Muammo effektlar yo'qligida emas, ular juda ko'pligida.

## 2. Maqsadlar

- Yorug' kayfiyat: oq fon, qora matn, ko'p bo'sh joy (foydalanuvchi tanlovi: "A. Yorug'").
- Bitta asosiy scroll lahzasi: **hisobotga yaqinlashish** (foydalanuvchi tanlovi: "2"). Batafsil 8-bo'limda.
- Liquid glass faqat **yuqoridagi menyuda** (foydalanuvchi tanlovi: "1"). Boshqa hech qayerda shisha bo'lmaydi.
- Barcha sahifalar bir uslubda (natija sahifasi keyinroq, 9-bo'limga qarang).
- Matnlar yangidan yoziladi (10-bo'lim).

## 3. Maqsad emas (bu ishga kirmaydi)

- Backend, API, auth, to'lov, AI mantig'i. Route'lar, `lib/` dagi server kodi va testlari o'zgarmaydi.
- Natija sahifasi `/roast/[id]` va `components/roast/*`: Bilolxonning to'lov branchi merge bo'lgandan keyin alohida ish sifatida qilinadi.
- Qorong'i rejim (dark mode).
- Yangi funksiyalar (solishtirish, share kartasi va h.k.).

## 4. Anti-maqsadlar (texnik jihatdan ishlasa ham muvaffaqiyatsizlik)

- "AI slop" ko'rinishi: gradient, glow, binafsha rang, emoji yorliqlar, "✨ New" belgilari, katta harfli siyrak yorliqlar, pulsatsiya qiluvchi elementlar.
- Scroll'ni o'g'irlash: smooth-scroll kutubxonalari, scroll tezligini o'zgartirish, sahifani "yopishtirib" qo'yish.
- Soxta ma'lumot haqiqiydek ko'rsatilishi: o'ylab topilgan mijozlar, raqamlar, iqtiboslar, logotiplar.
- Sekin sayt: Lighthouse Performance 90 dan past bo'lishi.
- Har bir bo'limda animatsiya. Bitta asosiy lahza, qolgani tinch.

## 5. Cheklovlar

- **Gradient yo'q.** Hech qayerda: fon, matn, tugma, chegara.
- **Shisha faqat header'da.** Ilova 3 dagi "header'da blur va soya yo'q" qoidasi faqat shu yer uchun bekor qilinadi.
- **Yangi animatsiya kutubxonasi qo'shilmaydi** (Motion, GSAP, Lenis yo'q). Foydalanuvchi tanlovi: "A".
- WCAG AA: matn kontrasti ≥ 4.5:1, katta matn ≥ 3:1, klaviatura bilan to'liq ishlash, ko'rinadigan fokus.
- `prefers-reduced-motion`: hamma harakat o'chadi, kontent statik holda to'liq ko'rinadi.
- Ekranlar: 375px, 768px, 1440px. Gorizontal scroll yo'q.
- Lighthouse: Performance ≥ 90, Accessibility ≥ 95 (bosh sahifa, mobil).
- `npm run lint`, `npm test`, `npm run build` yashil.
- Sahifadagi har bir da'vo haqiqatga mos (rejadagi D4): to'lov ishlamaguncha $5 rejasi "Coming soon" deb belgilanadi.

## 6. Yondashuvlar

| Yondashuv | Afzalligi | Kamchiligi | Qaror |
|---|---|---|---|
| **A. O'zimizning yengil scroll mexanizmi** (`lib/use-scroll-progress.ts` + CSS transform) | Kutubxonasiz, tez, hamma brauzerda ishlaydi, repo'da sinalgan | Harakatni qo'lda sozlash kerak | **Tanlandi** (foydalanuvchi) |
| B. Motion yoki GSAP ScrollTrigger | Murakkab ketma-ketliklar oson | +30–60 KB JS, bitta lahza uchun ortiqcha | Rad etildi |
| C. Yangi alohida sayt yoki shablon | Toza boshlash | Auth, to'lov, AI, testlarni qayta ulash kerak | Rad etildi |

## 7. Dizayn tizimi

### Ranglar (`app/globals.css`, `@theme`)

| Token | Qiymat | Ishlatilishi |
|---|---|---|
| `bg` | `#ffffff` | Asosiy fon |
| `bg2` | `#f5f5f7` | Kartalar, ikkinchi darajali bo'limlar |
| `fg` | `#1d1d1f` | Asosiy matn, qora tugmalar |
| `fg2` | `#6e6e73` | Ikkinchi darajali matn |
| `line` | `#d2d2d7` | Ingichka chiziqlar |
| `accent` | `#ff3b30` | Faqat katta baho raqamlari va xato belgilari (katta matn, 3:1 yetarli) |
| `accent-text` | `#d70015` | Kichik qizil matn kerak bo'lsa (4.5:1) |
| `link` | `#0066cc` | Matn ichidagi havolalar |

Boshqa rang yo'q. Yangi sahifalar faqat yangi tokenlarni ishlatadi.

**Eski ranglar hech qayerda qolmaydi** (foydalanuvchi: "eski rang qolmasin, yani sariq"). Krem/sariq fon (`#f1ece1`, `#e7e0d0`, `#faf7f1`), qum rangli chiziq (`#cdc3af`), eski qora (`#15130f`, `#47433b`, `#6b655a`) va eski qizil (`#e2311b`, `#b5240f`, `#c4261a`) `app/`, `components/` va `lib/` dan to'liq yo'qoladi. Shu jumladan `viewport.themeColor` ham `#ffffff` bo'ladi. Qabul tekshiruvi: bu qiymatlar bo'yicha `grep -rniE` 0 natija beradi.

**Eski token nomlari vaqtincha alias sifatida qoladi, lekin yangi ranglarga ulangan holda** (Claude qarori). Ya'ni nom qoladi, rang emas. `/roast/[id]` (va Bilolxonning `components/roast/*`) hali `border-ink`, `bg-card2`, `text-brand`, `font-mono`, `hand`, `kicker`, `paper-ruled`, `link-draw` ishlatadi. Tailwind v4 mavjud bo'lmagan token uchun hech narsa chiqarmaydi, shuning uchun ularni o'chirish sahifani jimgina buzadi. Shu sababli eski nomlar yangi palitraga yo'naltiriladi: `ink`→`fg`, `paper`/`card2`/`surface`→`bg`/`bg2`, `brand`→`accent`, `brand-deep`/`brand-light`→`accent-text`, `line`→yangi `line`. `--font-mono` tizim mono shriftiga (`ui-monospace, SFMono-Regular, Menlo, monospace`) o'tadi. `hand`, `kicker`, `paper-ruled`, `link-draw` klasslari qoladi, lekin neytral ko'rinishga o'tkaziladi: qo'lyozma yo'q, chiziqli fon yo'q. Natija sahifasi kodiga tegilmaydi. Aliaslar natija sahifasi spec'ida olib tashlanadi. Bu Bilolxonning branchi bizdan oldin ham, keyin ham merge bo'lsa ishlaydi.

`globals.css` va `app/layout.tsx` umumiy fayllar. Ishni boshlashdan oldin Bilolxonga xabar beriladi (rejadagi I1), PR tavsifida ham yoziladi.

### Shrift

- Bitta oila: `-apple-system, BlinkMacSystemFont, "SF Pro Text", var(--font-inter), "Helvetica Neue", sans-serif`. Apple qurilmalarida SF, boshqalarida Inter (`next/font/google`, faqat `latin`).
- Archivo, Caveat, JetBrains Mono olib tashlanadi.
- Sarlavhalar: 600 og'irlik, harf oralig'i salbiy (`-0.03em` dan `-0.045em` gacha), satr balandligi 1.05.
- Asosiy matn: 17px, satr balandligi 1.47.

### Shakllar

- Tugmalar: kapsula (`rounded-full`). Asosiysi qora fonda oq matn, ikkinchisi havola ko'rinishida ("Learn more ›").
- Kartalar: `bg2`, `rounded-3xl` (taxminan 24–28px), soya yo'q, chegara yo'q.
- Bo'limlar orasidagi vertikal masofa katta (desktop'da 120–160px).

### Liquid glass (faqat header)

- Header ekran tepasidan 12px pastda suzib turadigan kapsula: logo, `Models`, `Pricing`, `Sign in` (kirgan foydalanuvchiga hozirgi `components/auth/account-status.tsx` ko'rinishi), qora `Roast my page` tugmasi. Kirish havolasi saqlanadi, chunki roast uchun ro'yxatdan o'tish majburiy (Claude qarori).
- CSS: `background: rgb(255 255 255 / 0.55)`, `backdrop-filter: blur(16px) saturate(180%)`, `border: 1px solid rgb(255 255 255 / 0.7)`, `box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.9), 0 8px 28px rgb(0 0 0 / 0.10)`. Gradient yo'q.
- `backdrop-filter` qo'llab-quvvatlanmasa (`@supports not`): `rgb(255 255 255 / 0.92)`.
- Linzadagidek "egilish" (SVG displacement) bu ishga kirmaydi: Chrome'dan boshqa brauzerda ishlamaydi.
- Mobil (< 640px): kapsulada logo va menyu tugmasi. Menyu ochilganda to'liq ekranli oq panel, Esc va tashqariga bosish yopadi, `aria-expanded` saqlanadi (hozirgi xatti-harakat).

## 8. Bosh sahifa tuzilishi (`app/page.tsx`)

Hozirgi 9 bo'lim o'rniga 5 bo'lim:

1. **Hero va asosiy lahza bitta bo'lim** (Claude qarori). Hero matni (sarlavha, bitta jumla, URL formasi) va kichik hisobot kartasi bitta pin qilingan sahnaning boshlang'ich holati. Karta **bitta element**, ikkita nusxa emas: shunda ekran o'quvchisi hisobotni ikki marta o'qimaydi. Forma bosh sahifada hozirgidek model tanlovisiz qoladi (`<RoastForm />`), model tanlovi faqat `/roast` sahifasida. Formadan keyin bitta ikkinchi darajali havola: "See an example ›" (scroll'ni boshlaydi).
2. **Asosiy lahza: hisobotga yaqinlashish.** Batafsil quyida. Scroll bilan hero matni yo'qoladi, karta kattalashadi.
3. **Qanday ishlaydi.** Uchta qadam, katta raqamlar va bir qatordan matn: Paste, Read, Fix. Animatsiyasiz yoki faqat ko'rinishga kirganda yumshoq paydo bo'lish.
4. **Narx.** Ikkita karta: Free (baho va 3 ta xato) va $5 Full fix (qayta yozilgan hero va 7 ta tuzatish). To'lov ishlamaguncha $5 kartasida "Coming soon" va tugma o'chirilgan.
5. **Yakun.** Modellar haqida bir qator va `/models` ga havola, FAQ (5–6 savol, akkordeon, klaviatura bilan ishlaydi), oxirgi CTA (forma yoki hero'ga havola).

Footer: oddiy, ikki ustun havolalar va mualliflik qatori. Katta logotip-yozuv (`footer-wordmark`) olib tashlanadi.

### Asosiy lahza: "hisobotga yaqinlashish"

- Bo'lim balandligi: desktop `300svh`, mobil `220svh` (hero shu bo'limning boshi). Ichida `sticky top-0 h-svh` sahna. Progress `useScrollProgress(ref, cb, "pin")` bilan olinadi (0..1). React qayta render qilinmaydi: qiymat CSS o'zgaruvchisiga yoziladi (`--p`), harakat faqat `transform` va `opacity` orqali.
- Bosqichlar (p bo'yicha):
  - 0–0.35: karta `scale(0.62)` dan `scale(1)` ga kattalashadi va desktop'da `min(1100px, 92vw)` kenglikni egallaydi. Sarlavha ("Every reason why.") sekin yo'qoladi.
  - 0.35–0.55: baho katta qilib chiqadi (0 dan haqiqiy qiymatgacha sanaladi), yonida `score_label`.
  - 0.55–0.80: 3 ta bepul xato birin-ketin paydo bo'ladi.
  - 0.80–1: qulflangan qism ko'rinadi: faqat umumiy sarlavhalar ("Rewritten hero", "3 value props", "7 fixes"), matn joyida kulrang chiziqlar, "Unlock the full fix" havolasi narx bo'limiga. Pullik ma'lumot (`paid_solution`, shu jumladan `actionable_fixes[].area`) repo'ga ham, DOM'ga ham kirmaydi (Claude qarori, AGENTS.md qoidasi).
- Karta mazmuni: bepul qism (`score`, `score_label`, `savage_summary`, 3 ta `free_points`) statik faylda: `lib/landing-example.ts`. **Qaysi sayt roast qilinishini foydalanuvchi tanlaydi** (14-bo'lim). Builder production Supabase'ga kirmaydi: ma'lumotni foydalanuvchi beradi. U kelguncha builder vaqtinchalik namunani yozadi va karta tepasida aniq "Example" belgisi turadi. Bu namuna merge'dan oldin almashtiriladi.
- `prefers-reduced-motion`: sticky yo'q, karta to'liq hajmda, barcha qismlar darhol ko'rinadi.
- Ekran o'quvchilari: kontent DOM'da tartib bilan turadi, `aria-hidden` ishlatilmaydi. Ko'rinish faqat vizual.
- Mobil: `scale` oralig'i 0.85–1, karta to'liq kenglikda.

## 9. Boshqa sahifalar

Hammasi bir xil tokenlar, shrift, kartalar va tugmalar bilan, animatsiyasiz (faqat hover va fokus holatlari):

- `/roast` (URL formasi va model tanlovi).
- `/login`, `/signup` (`components/auth/*`): markazlashgan bitta karta.
- `/models`, `/models/[slug]`, `/vendors`, `/vendors/[vendor]` (`components/models/*`): ro'yxatlar `bg2` kartalarda, filtrlar kapsula tugmalar.
- Yangi umumiy `app/not-found.tsx` yaratiladi (hozir yo'q, Next'ning standart 404 sahifasi chiqadi). `app/roast/[id]/not-found.tsx` natija sahifasi bilan birga qoladi (Claude qarori).
- **`/roast/[id]` bu ishga kirmaydi.** Bilolxonning to'lov branchi (`origin/bilolxon`: `app/roast/[id]/page.tsx`, `components/roast/*`) merge bo'lgandan keyin alohida spec bilan qilinadi. Shu vaqtgacha bu sahifa yangi tokenlar bilan "o'z-o'zidan" o'zgaradi. Builder sahifani qo'lda tuzatmaydi, faqat buzilmaganini (o'qiladi, tugmalar ko'rinadi) tekshiradi.

## 10. Matnlar

- Ingliz tilida (sayt tili o'zgarmaydi). Nom "BrutalRoast" qoladi.
- Ohang: qisqa, aniq, ishonchli. Bitta gapda bitta fikr. Undov belgisi, emoji, "revolutionary", "AI-powered", "unlock your potential" kabi so'zlar yo'q.
- Raqamli da'volar faqat tasdiqlanganda (masalan, "30 seconds" faqat o'lchangan bo'lsa).
- Roast uchun ro'yxatdan o'tish majburiy, shuning uchun "No signup" yozilmaydi.
- Hero uchun boshlang'ich qoralama: sarlavha "Every reason people leave.", ostida "Paste a URL. Get a score out of 10 and the exact fix." Builder qolgan matnlarni shu ohangda yozadi. Yakuniy matnlar PR'da foydalanuvchi tasdig'idan o'tadi.

## 11. Olib tashlanadigan narsalar

`components/landing/`: `roast-marquee`, `autopsy`, `headline-test`, `sins`, `scroll-stamp`, `ink-trail`, `grade-card`, `terminal-demo`, `peek-block`, `final-cta`, `hero` (yangisi bilan almashadi), `pricing`, `faq`, `models-teaser` (yangilari yoziladi). `components/footer-wordmark.tsx`. `globals.css` dagi `paper-ruled`, `enter-strike`, `enter-write`, `hand`, `link-draw`, `kicker` va shunga o'xshash klasslar, ishlatilmay qolsa. `roast-form.tsx` mantig'i (model tanlovi, `buildRoastBody`, xatolar) saqlanadi, faqat ko'rinishi o'zgaradi.

## 12. Ish tartibi va topshirish

Bitta branch `feature/redesign-light`, har bir qadam alohida commit, oxirida bitta PR (`main` ga):

1. Tokenlar, shrift, header (shisha), footer.
2. Bosh sahifa: hero, asosiy lahza, qanday ishlaydi, narx, yakun.
3. `/roast`, `/login`, `/signup`.
4. Modellar va vendorlar sahifalari, `not-found`.
5. Eski komponentlar va CSS'ni tozalash.
6. Tekshiruv: 375/768/1440 skrinshotlar, Lighthouse, klaviatura, reduced-motion.

Har commit'dan oldin lint, test va build. PR'da har sahifaning oldin va keyin skrinshotlari bo'ladi.

## 13. Tashqi hujjatlarga havolalar

"Ilova 3" va "D4" repo'da emas, ular `~/Desktop/brutalRoast.md` (loyiha rejasi) ichida. Builder uchun kerakli qismi shu yerda:

- **Ilova 3 (header va gradient qoidasi):** gradient yo'q; header solid edi, blur va soya yo'q edi; ikkita havola va bitta CTA; 640px dan past mobil menyu; Esc yopadi, `aria-expanded`. **Bu spec Ilova 3 ni dizayn bo'yicha to'liq almashtiradi.** Saqlanadigan qoidalar: gradient yo'q, mobil menyu, Esc, `aria-expanded`. Bekor qilinadigan qoidalar: header'da blur va soya yo'qligi (endi shisha) va "ikkita havola" (endi `Sign in` ham bor).
- **D4 (da'volarni tasdiqlash):** sahifadagi har bir da'vo ("$5 one-time", "Free roast" va boshqalar) haqiqatga mos bo'lishi kerak. To'lov ishlamasa, "$5" yashiriladi yoki "Coming soon" deb belgilanadi.

## 14. Foydalanuvchi qarori kutilmoqda

- Bosh sahifadagi namuna hisobot qaysi sayt bo'yicha bo'ladi? (8-bo'lim). Claude tavsiyasi: BrutalRoast'ning eski "qizil ruchka" landing sahifasi (huquqiy xavf yo'q). Javob kelguncha builder "Example" belgili vaqtinchalik namuna bilan quradi. Bu qaror ishni to'xtatmaydi.

## 15. Builder'ga qoldirilgan qarorlar

- Aniq piksel qiymatlari, masofalar, harakat egri chiziqlari (easing), har bir bosqich davomiyligi 8-bo'limdagi chegaralar ichida.
- "Qanday ishlaydi" va FAQ matnlari (10-bo'lim ohangida).
- Komponentlarni qanday bo'lish (server yoki client komponent), faqat scroll lahzasi va header menyusi client bo'ladi.
- Hover va fokus holatlarining aniq ko'rinishi.
