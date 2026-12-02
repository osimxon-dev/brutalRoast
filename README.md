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
