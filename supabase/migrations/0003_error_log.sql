-- Roast natijasi DB ga yozilmay qolganda (2 urinishdan keyin ham) natijani saqlash.
-- lib/persist-roast.ts shu jadvalga yozadi. Jadval bo'lmasa ham ilova ishlaydi (log'ga tushadi).
create table if not exists public.error_log (
  id bigint generated always as identity primary key,
  request_id text not null,
  kind text not null,
  url text,
  message text,
  payload jsonb,
  created_at timestamptz not null default now()
);

create index if not exists error_log_request_idx on public.error_log (request_id);

alter table public.error_log enable row level security;
-- Policy yo'q: faqat service role (server) yozadi/o'qiydi.
