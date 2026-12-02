create extension if not exists pgcrypto;

create table if not exists public.roasts (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  screenshot_url text,
  score numeric(3,1) check (score is null or (score >= 1 and score <= 10)),
  ai_data jsonb,
  is_paid boolean not null default false,
  created_at timestamptz not null default now()
);

-- score/ai_data nullable: Bosqich 1 da AI hali yo'q; Bosqich 2 da to'ldiriladi.
create index if not exists roasts_url_created_idx on public.roasts (url, created_at desc);

alter table public.roasts enable row level security;
-- Policy yo'q: faqat service role (server) o'qiydi/yozadi.
