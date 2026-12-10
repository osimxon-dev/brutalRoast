# BrutalRoast — Polar orqali $5 lik "full fix" to'lovi

Sana: 2026-12-08. Branch: `feature/polar-payments` (`main` e061fb4 ustidan). Holat: dizayn, foydalanuvchi tasdig'ini kutmoqda.

## 1. Maqsad va sabab

Foydalanuvchi so'rovi (so'zma-so'z): "endi keyingi qadamni qil". README'dagi yo'l xaritasida faqat ikki band belgilanmagan: "LemonSqueezy checkout and signed webhook" va "Paywall and unlocked Fix Blueprint". Foydalanuvchi "To'lovni ko'chirish" variantini tanladi, ya'ni Bilolxonning Lemon Squeezy kodini `main` ga ko'chirishni. Qaytarish qoidasi sifatida esa "14 kun ichida" variantini tanladi.

Keyin Lemon Squeezy yopilayotgani ma'lum bo'ldi (6-bo'lim). Foydalanuvchiga to'lov hisobi haqida savol berdim. Javobi (so'zma-so'z): "savolinga tushunganim yoq shuning uchun o'zing bilib qil". Demak, to'lov xizmatini va qolgan texnik qarorlarni men tanlayman. Ular 14-bo'limda ro'yxat qilingan.

Sabab: bepul roast ishlaydi. To'liq tuzatish (yangi hero matni, 3 ta qiymat taklifi va 7 ta tuzatish) har bir roast uchun allaqachon yaratilib, `ai_data.paid_solution` da saqlanadi. Lekin uni hech kim sotib ololmaydi. Bu ish uni roast egasiga bir martalik $5 ga sotiladigan qiladi.

## 2. Maqsadlar

- Roast egasi o'z hisobot sahifasida "Unlock for $5" tugmasini bosadi va Polar'ning to'lov sahifasiga o'tadi.
- To'lovdan keyin o'sha sahifaga qaytadi va to'liq tuzatishni ko'radi. Matnni nusxalash mumkin.
- Faqat Polar'ning imzolangan webhook'i roastni ochadi (`is_paid = true`). To'lov sahifasidan qaytishning o'zi to'lovga dalil emas.
- To'liq qaytarilgan to'lov (refund) roastni yana qulflaydi.
- 14 kunlik qaytarish qoidasi shartlar, FAQ va narxlar sahifasida yoziladi.
- Polar kalitlari qo'yilmagan bo'lsa, sayt hozirgidek "Coming soon" ko'rsatadi. Buzilgan tugma bo'lmaydi.
- To'liq tuzatish hech qachon mijoz nomi, iqtibos, raqam yoki logotipni o'ylab topmaydi. Isbot kerak bo'lsa, `[customer quote]` kabi joy belgisi qo'yiladi. Buning uchun `lib/prompts/roast-system.ts` ga bitta qoida qo'shiladi. Sababi: Polar qoidalari soxta sharh va soxta ijtimoiy isbotni taqiqlaydi. Bundan tashqari, sotib olingan matnni saytiga qo'ygan odam o'z mijozlarini aldab qo'ymasligi kerak.

## 3. Maqsad emas (bu ishga kirmaydi)

- Obuna, paket (bir nechta roast uchun bitta to'lov), chegirma kodlari, boshqa odamga sotib olish.
- Xaridlar tarixi sahifasi, o'zi bosiladigan "refund" tugmasi. Pulni jamoa Polar panelidan qaytaradi.
- Login'dan keyin `next` bilan ortga qaytish. Roast yaratish uchun kirish shart, shuning uchun egasi odatda hisobotni kirgan holda ko'radi. Bu alohida ish.
- `sitemap.xml`, yangi migratsiya va jadval, `lib/types.ts` ni o'zgartirish.
- Changelog yozuvi. U to'lovlar haqiqatan ochilgan kuni qo'shiladi, chunki "What's new" sahifasi hali ko'rinmaydigan narsani e'lon qilmasligi kerak.
- Bilolxonning Lemon Squeezy kodini ko'chirish (6-bo'lim).

## 4. Anti-maqsadlar (texnik jihatdan ishlasa ham muvaffaqiyatsizlik)

- Pullik matn to'lamagan egaga, boshqa odamga yoki brauzerga yuborilgan HTML ichiga tushib qolsa.
- Roast webhook'siz, faqat `success_url` ga qaytish bilan ochilsa.
- Preview yoki sandbox sozlamasi adashib haqiqiy puldan foydalansa.
- Qistovchi savdo uslubi: taymer, "limited", yopishqoq pastki savdo paneli, gradient, hype so'zlar.
- Qaytarish qoidasi yashirilgan bo'lsa yoki to'lov tugmasi yonida ko'rinmasa.
- Bitta roast uchun interfeys orqali ikki marta to'lov olinsa.
- To'lov sozlanmagan saytda bosilganda xato beradigan tugma.

## 5. Cheklovlar

- AGENTS.md: "Pullik matn (`paid_solution`) faqat `is_paid=true` bo'lganda API javobida bo'lishi kerak". Bu qoidani `lib/roast-results.ts` allaqachon bajaradi: matn faqat `is_paid` va ko'ruvchi egasi bo'lganda qaytadi.
- AGENTS.md: PR'dan oldin `npm run build` va `npm run lint` o'tishi kerak. Bitta vazifa uchun bitta branch va bitta PR.
- Umumiy fayllar: `package.json` (`@polar-sh/sdk` qo'shiladi) va `.env.example` (`POLAR_*` kalitlari). Ularni o'zgartirishdan oldin tracker'da e'lon qilish kerak. Buni foydalanuvchi qiladi, men tracker'ga yoza olmayman.
- Next.js 16, `cacheComponents`. Cookie o'qiydigan qism (ko'ruvchi kim ekani) `Suspense` ichida qoladi. Hozirgi `Report` komponenti allaqachon `Suspense` ichida.
- Polar hujjati: production'ga faqat sandbox'dagi integratsiya ishlashi tasdiqlangach va foydalanuvchi so'ragach o'tiladi. Production haqiqiy pul bilan ishlaydi.
- Dizayn qoidalari testlari (`tests/design-rules.test.ts`): hype so'zlar yo'q, `backdrop-filter` faqat header'da. Yangi matnlar ham shu skanerdan o'tadi.
- Hisob ochish, shaxsni tasdiqlash (pasport va selfi), bank hisobini ulash va kalitlarni Vercel'ga qo'yishni jamoa o'zi qiladi (12-bo'lim).

## 6. Yondashuvlar

Tekshiruvlar 2026-12-08 sanasida qilindi, manbalar oxirida.

**A. Bilolxonning Lemon Squeezy kodini ko'chirish (rad etildi).**
- Lemon Squeezy 2026-11-16 dan beri yangi do'kon ochmaydi va 2027-03-31 da to'lov qabul qilishni to'xtatadi.
- Repodagi birinchi commit va Bilolxonning to'lov commit'i 2026-12-02 sanali. Branchda do'kon manzili yo'q, rejadagi test to'lov bandi belgilanmagan. Do'kon borligiga dalil topilmadi.
- Do'kon bo'lgan taqdirda ham sotuv taxminan 16 hafta ishlaydi, keyin boshqa tizimga majburiy ko'chishga to'g'ri keladi.

**B. Stripe, Vercel Marketplace orqali (rad etildi).** Vercel'ning to'lov bo'limida faqat Stripe bor va Vercel uni tavsiya qiladi.
- Stripe'ning mamlakatlar ro'yxatida O'zbekiston yo'q.
- Stripe Managed Payments (soliqni ham o'zi yuritadigan xizmat) faqat AQSh, Kanada, Yevropa, Buyuk Britaniya, Avstraliya, Gonkong, Yaponiya va Singapurdagi bizneslarni qabul qiladi.
- Jamoada chet el kompaniyasi bor deb hisoblamadim. Agar bo'lsa, bu yondashuvni qayta ko'rib chiqish mumkin.

**C. Polar (tanlandi).**
- Polar "merchant of record", ya'ni sotuvchi sifatida soliqni o'zi hisoblab to'laydi.
- Pulni Stripe Connect Express orqali oddiy shaxslarga ham, bizneslarga ham o'tkazadi. To'lov oladigan davlatlar ro'yxatida O'zbekiston bor (Asia Pacific qatori).
- Xaridor AQSh sanksiyasi ostidagi davlatlardan (Kuba, Eron, Shimoliy Koreya, Rossiya, Suriya) boshqa hamma joydan sota oladi.
- Sandbox, rasmiy TypeScript SDK va webhook imzosini tekshirish funksiyasi bor.
- Narx (Starter rejasi, oylik to'lovsiz): har bir tranzaksiyadan 5% + 50¢, AQShdan tashqari kartalarga yana +1.5%. Komissiya xaridor to'lagan jami summadan, soliq bilan birga hisoblanadi. Narx soliqni o'z ichiga oladi (10-bo'lim), shuning uchun $5 lik sotuvdan quyidagicha qoladi:
  - soliq olinmaydigan AQSh xaridoridan $4.25;
  - soliqsiz boshqa davlatdan taxminan $4.18;
  - 20% QQSli Yevropa davlatidan taxminan $3.34 ($0.83 QQS va $0.83 komissiya).
  - Pulni yechib olishda yana Stripe'ning to'lovi qo'shiladi.
- Qaytarishda (refund) tranzaksiya to'lovi qaytmaydi. Bankka shikoyat (dispute) har biri $15 turadi, natijasidan qat'i nazar.
- **Xavf.** Polar qoidalarida (Acceptable Use Policy, 2026-10-01 dan amalda) "AI Content Generation tools (text, image, video, voice)", "Marketing services" va "Marketing & outreach tools" "closer review" ro'yxatida turibdi: "may not be accepted". BrutalRoast AI yordamida sayt matnini yozadi, shuning uchun Polar uni qo'lda tekshirishi yoki rad etishi mumkin. Taqiqlangan ro'yxatda BrutalRoast yo'q.
  - Xavfni kamaytirish: jamoa Polar'ga ko'rib chiqish uchun ariza (review) ni build bilan parallel, iloji boricha erta yuboradi (12-bo'lim). Mahsulot tavsifi uni sayt sahifalarini ko'rib chiqadigan SaaS sifatida halol tasvirlaydi.
  - Polar rad etsa, faqat Polar'ga bog'liq qism almashadi: `lib/polar.ts`, ikkita route va matnlardagi xizmat nomi. Unda Stripe ishlaydigan davlatda kompaniya ochish (Stripe Atlas) yoki boshqa xizmatni tekshirish ko'rib chiqiladi.

**D. Paddle, Dodo Payments va boshqalar (tanlanmadi).** Ular O'zbekistondagi sotuvchini qabul qilishi tekshiruvda tasdiqlanmadi, Polar'niki esa sahifaning o'zida tasdiqlandi.

**E. Payme yoki Click (rad etildi).** Ular faqat O'zbekiston kartalarini qabul qiladi, sayt esa ingliz tilida butun dunyoga sotadi.

C ichidagi oqim uchun tanlov:
- **C1. Serverda yaratilgan checkout session, o'sha tabda o'tish va webhook (tanlandi).** `metadata` va xaridor serverda, egasi tekshirilgandan keyin belgilanadi. Polar `success_url` orqali hisobotga qaytaradi.
- **C2. Ommaviy checkout havolasi, yangi tab va kutish (rad etildi).** Bu Bilolxonning Lemon Squeezy'dagi usuli. Unda `metadata` brauzerdan keladi, egasini bog'lab bo'lmaydi va yangi tab noqulay.
- **C3. Sahifa ustida ochiladigan checkout, `@polar-sh/checkout` (hozircha yo'q).** Bu yana bitta paket va qo'shimcha sozlash talab qiladi. Keyinroq qo'shish mumkin.

## 7. Oqim

1. Egasi hisobotda "Unlock for $5" tugmasini bosadi. Brauzer `POST /api/roast/[id]/checkout` ga murojaat qiladi.
2. Server quyidagilarni tekshiradi:
   - to'lov sozlanganmi (aks holda 503);
   - ko'ruvchi kirganmi (aks holda 401);
   - `id` to'g'rimi (aks holda 400);
   - roast mavjud, hisoboti tayyor va yashirilmaganmi (aks holda 404);
   - ko'ruvchi roast egasimi (aks holda 403);
   - roast hali to'lanmaganmi (aks holda 409).
3. Server Polar'da checkout session yaratadi va `{ url }` qaytaradi. Polar xato bersa, 502. Session'ga quyidagilar beriladi:
   - mahsulot `POLAR_PRODUCT_ID`;
   - `external_customer_id` = Supabase foydalanuvchi id'si;
   - `customer_email` = foydalanuvchi emaili (agar bor bo'lsa);
   - `metadata: { roast_id }`;
   - `success_url` = `<origin>/roast/<id>?checkout_id={CHECKOUT_ID}`;
   - `return_url` = `<origin>/roast/<id>`.
4. Brauzer o'sha tabda Polar'ning to'lov sahifasiga o'tadi.
5. To'lov o'tgach, Polar `POST /api/webhook/polar` ga `order.paid` hodisasini yuboradi. Server:
   - imzoni SDK'ning `validateEvent` funksiyasi bilan tekshiradi. Imzo noto'g'ri bo'lsa 403, tanilmagan hodisa bo'lsa 202 qaytaradi (Polar hujjati shunday deydi);
   - buyurtmadagi mahsulot `POLAR_PRODUCT_ID`, `metadata.roast_id` haqiqiy UUID va buyurtmadagi xaridorning `external_id` si roastning `user_id` siga teng ekanini tekshiradi;
   - shundan keyingina `is_paid = true` qiladi. Yangilash faqat `id` mos, `is_paid = false` va `ai_data` bo'sh bo'lmaganda ishlaydi, shuning uchun hodisa qayta kelsa hech narsa o'zgarmaydi;
   - bazada xato bo'lsa 500 qaytaradi, shunda Polar qayta yuboradi.
6. Egasi `success_url` orqali qaytadi. Agar roast hali to'lanmagan bo'lsa (webhook kechikkan), sahifa "Confirming your payment…" deb ko'rsatadi:
   - mavjud `GET /api/roast/[id]` ni qisqa oraliqlarda tekshiradi;
   - `paid_solution` kelgach sahifani serverdan yangilaydi (`router.refresh()`);
   - taxminan bir daqiqadan keyin ham kelmasa, sahifani bir daqiqadan keyin yangilashni so'raydigan matn chiqaradi.
7. Refund: `order.refunded` hodisasi keladi. Xuddi shu uch tekshiruvdan keyin, buyurtma holati `refunded` (to'liq qaytarilgan) bo'lsa, `is_paid = false` qilinadi. `partially_refunded` bo'lsa hech narsa o'zgarmaydi.
   - Qoida: 14 kun ichida so'ralsa, savolsiz to'liq qaytariladi. Pulni jamoa Polar panelidan qaytaradi, kod 14 kunni hisoblamaydi.
   - Polar dispute'ning oldini olish uchun pulni o'zi ham qaytarishi mumkin. U holda ham shu hodisa keladi va roast qulflanadi.

Bir roast uchun ikkinchi to'lov: interfeys to'langan roastda tugmani ko'rsatmaydi, server esa 409 qaytaradi. Qolgan yagona holat — ikki tabda ikkala checkout'ni ham oxirigacha to'lash. Bu juda kam uchraydi. Shunda bitta to'lov qaytarilsa roast qulflanib qoladi va jamoa uni Supabase'da qo'lda ochadi. Bu ma'lum cheklov sifatida qabul qilindi. Buyurtmalar jadvali bu ishga kirmaydi.

## 8. Hisobot sahifasidagi holatlar

Sahifa ko'ruvchini `getCurrentUser()` bilan aniqlaydi va uning id'sini `readRoastResult(id, viewerId)` ga beradi. Hozirgi kodda bu joyda `null` uzatiladi va izohda keyinroq user id berilishi yozilgan. Metadata va OG rasm avvalgidek `null` ko'ruvchi bilan ishlaydi.

| Kim ko'ryapti | To'lov sozlanmagan | Sozlangan, to'lanmagan | To'langan |
| - | - | - | - |
| Egasi | "Coming soon" (hozirgidek) | "Unlock for $5" tugmasi. Ostida: bir martalik to'lov, 14 kun ichida to'liq qaytarish, to'lovni Polar qiladi | Ochilgan to'liq tuzatish |
| Egasi, `checkout_id` bilan qaytgan | "Coming soon" | "Confirming your payment…" (7-bo'lim, 6-qadam) | Ochilgan to'liq tuzatish |
| Boshqa kirgan odam | "Coming soon" | Qulf: "Only the person who ran this roast can unlock the full fix." | Xuddi chapdagidek. To'langani bildirilmaydi |
| Kirmagan odam | "Coming soon" | Qulf: "Ran this roast? Sign in to unlock the full fix." | Xuddi chapdagidek |

- Qulflangan ko'rinish hozirgi uchta sarlavha va kulrang chiziqlardan iborat bo'lib qoladi. Unda pullik matn yo'q.
- Ochilgan ko'rinishda quyidagilar bo'ladi:
  - yangi hero: sarlavha, ostki sarlavha va tugma matni, ular uchun "Copy" tugmasi (clipboard ishlamasa, tanlab olinadigan matn);
  - 3 ta qiymat taklifi;
  - 7 ta tuzatish.
- Ochilgan ko'rinish Bilolxonning `components/roast/unlocked-blueprint.tsx` faylidan boshlanadi (`origin/bilolxon`, 6e8a0e2) va hozirgi dizaynga moslanadi: `card`, `bg-bg3`, token ranglar, gradientsiz. Undan nimadir olinsa, commit'ga `Co-authored-by` qatori bilan uning muallifligi yoziladi.
- Uning yopishqoq mobil savdo paneli olinmaydi (4-bo'lim).
- `GET /api/roast/[id]` hozir ham `is_paid` ni har kimga qaytaradi. Bu avvaldan bor xatti-harakat, uni o'zgartirmayman.

## 9. Server qismlari

- `lib/polar.ts` (`server-only`). Unda uchta narsa bo'ladi:
  - sozlamalarni o'qish: uch kalit ham bo'lsa sozlamalar, aks holda `null`;
  - `paymentsEnabled()`;
  - roast uchun checkout yaratish.
- Muhit o'zgaruvchilari:
  - `POLAR_ACCESS_TOKEN`;
  - `POLAR_WEBHOOK_SECRET`;
  - `POLAR_PRODUCT_ID`;
  - `POLAR_SERVER`: `sandbox` yoki `production`. Preview va mahalliy muhitda standart qiymat `sandbox`.
- `paymentsEnabled()` ikki shart bajarilganda `true` qaytaradi:
  - uchta kalit ham bor;
  - production deploy'da (`VERCEL_ENV === "production"`) `POLAR_SERVER` aniq `production` deb yozilgan.
- Bu shart ikki xatodan himoya qiladi. Ikkala holatda ham sayt "Coming soon" ko'rsatadi, xato beradigan tugma chiqmaydi va test kartasi bilan haqiqiy saytda roast ochilmaydi:
  - ishga tushirishda `POLAR_SERVER=production` qo'yish esdan chiqadi;
  - sandbox kalitlari "All environments" uchun qo'yilib, production'ga ham tushib qoladi.
- `app/api/roast/[id]/checkout/route.ts`: `POST`, 7-bo'limdagi 1–3-qadamlar.
- `app/api/webhook/polar/route.ts`: `POST`, 7-bo'limdagi 5- va 7-qadamlar.
- Bazaga faqat service role mijozi (`createServiceClient`) yozadi.
- Log `logMetric` orqali yoziladi, `service: "polar"` bilan: checkout yaratish va har bir webhook hodisasi, natijasi va `roast_id`. Kalitlar, email va to'lov ma'lumotlari log'ga yozilmaydi.
- `package.json`: `@polar-sh/sdk` (rasmiy SDK, versiyalangan API mijozi). Boshqa yangi paket yo'q.
- `.env.example`: to'rtta `POLAR_*` kaliti, qiymatsiz, izoh bilan.

## 10. Matnlar

Hammasi ingliz tilida, oddiy va aniq yoziladi. Hype so'zlar ishlatilmaydi. Narx hamma joyda "$5".

Polar'da narx soliqni o'z ichiga olgan (tax-inclusive) qilib sozlanadi, ya'ni har bir xaridor aynan $5 to'laydi. Bu Polar panelidagi sozlama, kodda emas.

Ikki holatda ham to'g'ri bo'lgan matnlar (to'lov ochilgan va ochilmagan):

- **FAQ, "Payments" guruhi:**
  - "What will the $5 fix include?" → "What does the full fix include?". Javobdan "It is not available yet" olib tashlanadi.
  - "When can I buy the full fix?" → "How do I buy the full fix?". Javob: roast egasi hisobot sahifasida "Unlock for $5" ni bosadi; agar "Coming soon" yozilgan bo'lsa, to'lov hali ochilmagan.
  - Yangi savol: "Can I get a refund?". Javob: 14 kun ichida so'rasangiz, $5 to'liq va savolsiz qaytariladi, qaytarilgach to'liq tuzatish yana qulflanadi.
  - Yangi savol: "Who handles the payment?". Javob: Polar, bizning sotuvchimiz (reseller). U kartani qabul qiladi va soliqni hisoblaydi, biz karta ma'lumotlarini ko'rmaymiz.
  - Bosh sahifadagi 6 ta savol (`home`) o'zgarmaydi. Faqat shu guruhdagi uchinchi savolning matni yangilanadi.
- **Terms, "Payments" bo'limi:** to'liq tuzatish har bir roast uchun bir martalik $5. Uni Polar bizning sotuvchimiz sifatida sotadi va soliqni undiradi. 14 kun ichida so'ralsa, pul to'liq qaytariladi va tuzatish yana qulflanadi. Polar dispute'ning oldini olish uchun pulni o'zi ham qaytarishi mumkin.
- **Privacy:** Lemon Squeezy haqidagi qator Polar bilan almashtiriladi. Polar email va to'lov ma'lumotini oladi. Biz faqat roast to'langanini bilamiz, kartani ko'rmaymiz.
- `LEGAL_UPDATED` yangi sanaga o'zgartiriladi.
- **Pulni qanday so'rash** (receipt'ga javob yozish yoki Polar'ning xaridor portali) Polar hujjatidan tekshirilib, aynan shunday yoziladi. Saytga shaxsiy email qo'yilmaydi (foydalanuvchi avval "Email'siz" ni tanlagan).

`paymentsEnabled()` ga qarab o'zgaradigan matnlar:

- **Hisobot sahifasidagi qulflangan qism:** 8-bo'limdagi jadval bo'yicha.
- **Pricing sahifasi, "full fix" kartasi:**
  - to'lov sozlangan: "$5 once per roast", hisobotdan ochiladi, 14 kunlik qaytarish;
  - sozlanmagan: hozirgi "on its way" matni.
  - Sahifa statik va kalitlar build vaqtida o'qiladi. Vercel'da kalit o'zgarsa baribir qayta deploy qilinadi.

Yana: README'da yo'l xaritasidagi ikki band "Polar checkout and signed webhook" deb qayta nomlanadi va belgilanadi. "Payments (Polar)" bo'limi qo'shiladi: muhit o'zgaruvchilari, webhook manzili `/api/webhook/polar`, kerakli hodisalar `order.paid` va `order.refunded`.

## 11. Testlar

Vitest (node muhiti), mavjud testlar uslubida:

- `lib/polar.ts`:
  - kalit yetishmasa `null` qaytadi;
  - `POLAR_SERVER` ning standart qiymati `sandbox`;
  - `VERCEL_ENV=production` bo'lib, `POLAR_SERVER` yo'q yoki `sandbox` bo'lsa, `paymentsEnabled()` `false` qaytaradi;
  - checkout parametrlari (`success_url` ichida `{CHECKOUT_ID}`, `metadata.roast_id`, `external_customer_id`) to'g'ri.
- Checkout route'ning har bir javobi: 503, 401, 400, 404, 403, 409, 200 va Polar xatosida 502.
- Webhook route:
  - sozlanmagan bo'lsa 503;
  - imzo noto'g'ri bo'lsa 403;
  - tanilmagan hodisa 202;
  - `order.paid` to'g'ri bo'lsa roast ochiladi;
  - boshqa mahsulot, `metadata` yo'q yoki egasi mos emas bo'lsa ochilmaydi;
  - `order.refunded` to'liq bo'lsa qulflanadi, qisman bo'lsa o'zgarmaydi;
  - bazada xato bo'lsa 500.
  - Test payload'lari Standard Webhooks qoidasi bo'yicha imzolanadi.
- Sahifa holatini tanlovchi sof funksiya. 8-bo'limdagi jadvalning har bir katagi uchun test.
- Kontent testlari:
  - FAQ, terms va privacy'da "Lemon Squeezy" qolmagan;
  - "Polar" va "14 days" bor;
  - hype so'z skaneri yangi matnlarni ham qamraydi.
- Pullik matn test qilinadigan har bir holatda faqat to'lagan egasigacha yetadi.

Qo'lda sinov: Polar sandbox va Vercel preview deploy. Preview'lar Vercel himoyasi ostida bo'lsa, webhook manziliga "Protection Bypass for Automation" kaliti qo'shiladi. Mahalliy sinovda `polar webhook listen` ishlatiladi, lekin buning uchun `.env.local` da Supabase publishable kaliti kerak, u hozir yo'q. Sandbox hisobi bo'lmaguncha bu sinovni men o'tkaza olmayman.

## 12. Jamoa qiladigan ishlar

Men hisob ocha olmayman, shaxsni tasdiqlay olmayman va kalitlarni kirita olmayman. Bularni jamoa quyidagi tartibda qiladi:

1. **Build'dan oldin tracker'da e'lon qiling.** AGENTS.md umumiy fayllar o'zgarishidan oldin e'lonni talab qiladi.
   - `package.json` (`@polar-sh/sdk`) va `.env.example` (`POLAR_*`) o'zgaradi.
   - To'lov Lemon Squeezy'dan Polar'ga o'tdi.
   - Bu ish Bilolxonning "Natija va to'lov" vazifasining qolgan qismini bajaradi. Unga alohida ayting.
2. **Polar production hisobi va review, build bilan parallel, iloji boricha erta.** Maqsad: Polar BrutalRoast'ni qabul qiladimi, buni tezroq bilish (6-bo'lim, "Xavf").
   - polar.sh/start da tashkilot oching.
   - "Full fix" mahsulotini yarating: bir martalik $5, tax-inclusive.
   - Access token yarating. Review uchun shu yetarli, webhook keyin qo'shiladi.
   - Finance → Account bo'limida quyidagilarni to'ldiring:
     - egasining shaxsini tasdiqlash (pasport yoki ID karta va selfi);
     - pul tushadigan hisob (O'zbekistondagi bank hisobi, Stripe Connect Express orqali);
     - kamida 30 belgili mahsulot tavsifi;
     - sayt manzili;
     - tasdiqlangan support email. Xaridorlar uni Polar xatlarida ko'rishi mumkin, shuning uchun bu kimningdir shaxsiy manzili emas, jamoaning manzili bo'lsin. Saytga qo'yilmaydi.
   - "Submit for review" bosing.
   - Natija avtomatik, bir necha daqiqada keladi. Qo'lda tekshirish kerak bo'lsa kutiladi yoki appeal yuboriladi. Rad etilsa, menga ayting.
3. **Sandbox sinovi, PR'ning preview deploy'i tayyor bo'lgach:**
   - sandbox tashkilotini, mahsulotni va token'ni yarating;
   - webhook qo'shing: manzil `<preview>/api/webhook/polar` (kerak bo'lsa Vercel'ning "Protection Bypass for Automation" kaliti bilan), hodisalar `order.paid` va `order.refunded`, format Raw;
   - to'rtala kalitni Vercel'ning Preview muhitiga qo'ying (`POLAR_SERVER=sandbox`);
   - Polar'ning test kartasi bilan sotib olish va refund'ni sinab ko'ring.
4. **Ishga tushirish, review o'tgach:**
   - production webhook'ini qo'shing: `https://<domen>/api/webhook/polar`;
   - production kalitlarini Vercel'ning Production muhitiga qo'ying, `POLAR_SERVER=production` bilan;
   - qayta deploy qiling.
   - O'sha kuni changelog yozuvini qo'shamiz.

PR'ni kalitlar qo'yilmasdan ham merge qilish xavfsiz: ular yo'q bo'lsa, sayt "Coming soon" ko'rsatadi.

## 13. Quruvchiga qoldirilganlar

- SDK versiyasi (`2026-10` yoki `2027-01`) va Polar maydonlarining aniq nomlari. Ular o'sha paytdagi Polar hujjatidan olinadi.
- Komponentlarga bo'lish, "Confirming" holatida tekshirish oralig'i va kutish muddati.
- Origin'ni qayerdan olish (`NEXT_PUBLIC_APP_URL` yoki so'rov header'lari) va uni sahifadagi `reportUrl` bilan bo'lishish.
- Matnning aniq so'zlari, 10-bo'lim va hype skaneri doirasida.
- Test qilish usuli: modul chegarasida mock yoki dependency injection.
- `order.paid` payload'ida xaridorning `external_id` si bo'lmasligi mumkin. Unda quruvchi buyurtmani yoki xaridorni SDK orqali o'qib tekshiradi. Egasini tekshirish baribir majburiy (mening qarorim).
- Checkout route uchun alohida rate limit shart emas: unga faqat egasi kira oladi va to'langan roastda 409 qaytadi. Agar oson bo'lsa, quruvchi `lib/rate-limit.ts` ni qo'shishi mumkin (mening qarorim).

## 14. Men qilgan qarorlar (foydalanuvchi tekshirsin)

1. To'lov xizmati Polar (6-bo'lim). Lemon Squeezy yopilyapti, Stripe O'zbekistonda ishlamaydi. Polar AI matn yozadigan vositalarni qo'shimcha tekshiradi, shuning uchun review'ni erta yuborish kerak.
2. Narx soliqni o'z ichiga oladi: har bir xaridor aynan $5 to'laydi.
   - Jamoaga AQShdan $4.25, 20% QQSli Yevropadan taxminan $3.34 qoladi.
   - Teskari tanlov ham mumkin: "$5 plus tax". Unda Yevropada xaridor $6 to'laydi va jamoaga taxminan $4.11 qoladi.
   - Bu Polar panelidagi sozlama va matndagi bir so'z.
3. To'lov oynasi o'sha tabda ochiladi va hisobotga qaytadi (yangi tab emas).
4. Faqat roast egasi sotib oladi. Boshqalarga roast to'langani ko'rsatilmaydi.
5. To'liq refund roastni qulflaydi, qisman refund qulflamaydi.
6. Migratsiya yo'q. Ikki marta to'lash bilan bog'liq kam uchraydigan holat qo'lda hal qilinadi (7-bo'lim).
7. `POLAR_SERVER` ning standart qiymati `sandbox`. Production deploy'da to'lov faqat `POLAR_SERVER=production` aniq yozilganda yoqiladi.
8. Yuridik matnlar va FAQ ikki holatda ham to'g'ri qilib yoziladi. Faqat hisobot va pricing sahifasi `paymentsEnabled()` ga qarab o'zgaradi.
9. Changelog yozuvi to'lov ochilgan kuni qo'shiladi, bu PR'da emas.
10. Bilolxonning ochilgan tuzatish komponenti asos qilib olinadi va muallifligi yoziladi. Uning Lemon Squeezy kodi va yopishqoq savdo paneli olinmaydi.
11. AI prompt'iga qoida qo'shiladi: to'liq tuzatish mijoz nomi, iqtibos, raqam yoki logotipni o'ylab topmaydi, ularning o'rniga joy belgisi qo'yiladi (2-bo'lim).
12. Polar review natijasini kutmasdan quriladi. Rad etilsa, faqat Polar'ga bog'liq qism almashadi.

## Manbalar (2026-12-08)

- Lemon Squeezy yopilishi: https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy
- Stripe davlatlari: https://stripe.com/global
- Stripe Managed Payments talablari: https://docs.stripe.com/payments/managed-payments/eligibility
- Vercel Marketplace, Payments: https://vercel.com/marketplace/category/payments
- Polar davlatlari: https://polar.sh/docs/merchant-of-record/supported-countries
- Polar to'lovlari: https://polar.sh/docs/merchant-of-record/fees
- Polar Acceptable Use Policy (2026-10-01 dan amalda): https://polar.sh/legal/acceptable-use-policy
- Polar checkout session: https://polar.sh/docs/features/checkout/session.md
- Polar webhook: https://polar.sh/docs/quickstart/webhooks.md
- Polar refund: https://polar.sh/docs/features/refunds.md
- Polar buyurtma holatlari: https://polar.sh/docs/concepts/orders-and-subscriptions.md
- Polar'ga o'tish va review: https://polar.sh/docs/quickstart/go-live.md, https://polar.sh/docs/merchant-of-record/review-checklist.md
