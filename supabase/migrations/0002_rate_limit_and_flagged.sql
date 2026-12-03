-- Bosqich 1.1: IP bo'yicha rate limit (fixed window hisoblagich)
create table if not exists public.rate_limits (
  key text not null,
  window_start timestamptz not null,
  hits integer not null default 0,
  primary key (key, window_start)
);
alter table public.rate_limits enable row level security;
-- Policy yo'q: faqat service role.

-- Hisoblagichni atomik oshiradi va yangi qiymatni qaytaradi.
create or replace function public.rate_limit_hit(p_key text, p_window_seconds integer)
returns integer
language plpgsql
as $$
declare
  w timestamptz := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  n integer;
begin
  insert into public.rate_limits (key, window_start, hits)
  values (p_key, w, 1)
  on conflict (key, window_start) do update set hits = public.rate_limits.hits + 1
  returning hits into n;
  -- eski oynalarni vaqti-vaqti bilan tozalash
  if random() < 0.01 then
    delete from public.rate_limits where window_start < now() - interval '2 days';
  end if;
  return n;
end;
$$;
revoke all on function public.rate_limit_hit(text, integer) from public, anon, authenticated;

-- Bosqich 1.3: moderatsiyadan o'tmagan roastlar ommaga chiqmaydi
alter table public.roasts add column if not exists flagged boolean not null default false;
