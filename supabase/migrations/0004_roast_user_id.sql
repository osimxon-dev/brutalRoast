-- Roast egasi: login qilgan foydalanuvchi. Eski (anonim) yozuvlar uchun NULL qoladi.
-- Foydalanuvchi o'chirilsa, roast yo'qolmaydi (user_id NULL bo'ladi).
alter table public.roasts
  add column if not exists user_id uuid references auth.users (id) on delete set null;

create index if not exists roasts_user_created_idx on public.roasts (user_id, created_at desc);
