-- Polar buyurtmalari: har bir buyurtmaning oxirgi holati alohida saqlanadi.
-- roasts.is_paid endi shu jadvaldan hisoblanadi: roastda kamida bitta faol ('paid') buyurtma bo'lsa true.
-- Refund yakuniy: kechikib kelgan order.paid refund qilingan buyurtmani qayta ochmaydi,
-- bitta buyurtmaning refundi esa boshqa faol xaridni qulflamaydi.
create table if not exists public.roast_orders (
  order_id text primary key,
  roast_id uuid not null references public.roasts (id) on delete cascade,
  user_id uuid,
  status text not null check (status in ('paid', 'refunded')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists roast_orders_roast_idx on public.roast_orders (roast_id);

alter table public.roast_orders enable row level security;
-- Policy yo'q: faqat service role (server) o'qiydi/yozadi.

-- Buyurtma holatini yozadi va roast.is_paid ni qayta hisoblaydi. Faol buyurtmalar sonini qaytaradi.
-- Roast qatori qulflanadi: bir roast uchun bir vaqtda kelgan webhooklar navbat bilan ishlaydi.
create or replace function public.apply_polar_order(
  p_order_id text,
  p_roast_id uuid,
  p_user_id uuid,
  p_status text
)
returns integer
language plpgsql
as $$
declare
  active integer;
begin
  if p_status not in ('paid', 'refunded') then
    raise exception 'unknown order status %', p_status;
  end if;

  perform 1 from public.roasts where id = p_roast_id for update;
  if not found then
    return 0;
  end if;

  insert into public.roast_orders as o (order_id, roast_id, user_id, status)
  values (p_order_id, p_roast_id, p_user_id, p_status)
  on conflict (order_id) do update
    set status = case when o.status = 'refunded' then 'refunded' else excluded.status end,
        updated_at = now();

  select count(*) into active from public.roast_orders where roast_id = p_roast_id and status = 'paid';

  update public.roasts
     set is_paid = (active > 0 and ai_data is not null)
   where id = p_roast_id
     and is_paid is distinct from (active > 0 and ai_data is not null);

  return active;
end;
$$;
revoke all on function public.apply_polar_order(text, uuid, uuid, text) from public, anon, authenticated;
grant execute on function public.apply_polar_order(text, uuid, uuid, text) to service_role;
