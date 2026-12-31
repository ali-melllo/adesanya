create table if not exists products(id text primary key,name text not null,description text not null,category text not null,price_cents int not null check(price_cents>0),original_price_cents int,image text not null,rating numeric not null default 0,reviews int not null default 0,in_stock boolean not null default true,delivery text not null,badge text,highlights text[],max_quantity int);
create index if not exists products_category_idx on products(category);
create table if not exists orders(id text primary key,status text not null,data jsonb not null,created_at timestamptz default now());
create table if not exists tx_claims(tx_hash text primary key,order_id text not null references orders(id));
alter table products enable row level security;
alter table orders enable row level security;
alter table tx_claims enable row level security;
drop policy if exists "public read" on products;
create policy "public read" on products for select using(true);
-- orders and tx_claims have no policies: only the server (service role) can touch them.
create or replace function keep_paid() returns trigger language plpgsql as $$begin
  if old.status='paid' and new.status<>'paid' then return null; end if; return new; end$$;
create or replace trigger keep_paid before update on orders for each row execute function keep_paid();

-- Run from here down if you already ran the part above.
create table if not exists rate_limits(key text primary key,hits int not null,reset_at timestamptz not null);
create table if not exists stock(id bigint generated always as identity primary key,product_id text not null references products(id),secret text not null,order_id text references orders(id));
alter table rate_limits enable row level security;
alter table stock enable row level security;

create or replace function hit(p_key text,p_max int,p_secs int) returns boolean language sql as $$
  insert into rate_limits as r values(p_key,1,now()+make_interval(secs=>p_secs))
  on conflict(key) do update set
    hits=case when r.reset_at<now() then 1 else r.hits+1 end,
    reset_at=case when r.reset_at<now() then excluded.reset_at else r.reset_at end
  returning hits<=p_max $$;

-- Reserves codes once per order; all or nothing.
create or replace function claim_stock(p_order text,p_items jsonb) returns setof stock language plpgsql as $$
declare i record; n int;
begin
  perform pg_advisory_xact_lock(hashtext(p_order));
  if not exists(select 1 from stock where order_id=p_order) then
    for i in select * from jsonb_to_recordset(p_items) as x("productId" text,quantity int) loop
      update stock set order_id=p_order where id in(select id from stock where product_id=i."productId" and order_id is null limit i.quantity for update skip locked);
      get diagnostics n=row_count;
      if n<i.quantity then raise exception 'out of stock: %',i."productId"; end if;
    end loop;
  end if;
  return query select * from stock where order_id=p_order;
end $$;
revoke execute on function hit,claim_stock from public,anon,authenticated;

-- Part 3: accounts and discounts
create table if not exists users(id uuid primary key default gen_random_uuid(),username text unique not null,password_hash text not null,created_at timestamptz default now());
create table if not exists discounts(code text primary key,percent int not null check(percent between 1 and 90),active boolean not null default true,expires_at timestamptz,max_uses int);
alter table users enable row level security;
alter table discounts enable row level security;
alter table orders add column if not exists user_id text generated always as (data->>'userId') stored;
create index if not exists orders_user_id_created_at_idx on orders(user_id,created_at desc);

-- Part 4: offers and best sellers
create or replace view catalog with (security_invoker=true) as
select p.*,
  coalesce(round((1-p.price_cents::numeric/nullif(p.original_price_cents,0))*100),0)::int as discount_pct,
  coalesce((select sum((i->>'quantity')::int) from orders o, jsonb_array_elements(o.data->'items') i
    where o.status='paid' and i->>'productId'=p.id),0)::int as sold
from products p;

-- Part 5: home category cards (editable later from the admin panel)
create table if not exists categories(id text primary key,label text not null,color_from text not null,color_to text not null default 'transparent',icons text[] not null,position int not null default 0,active boolean not null default true);
alter table categories enable row level security;
drop policy if exists "public read" on categories;
create policy "public read" on categories for select using(active);
insert into categories(id,label,color_from,icons,position) values
 ('gaming-accounts','Accounts','#3b82f6','{/images/packs/steam.webp,/images/packs/ps5.png,/images/packs/xsgo.png}',1),
 ('game-keys','Game keys','#f97316','{/images/packs/dota-2-logo.gif,/images/packs/xsgo.png,/images/packs/v-bucks.png}',2),
 ('ai','AI tools','#10b981','{/images/packs/gpt.webp,/images/packs/claude.webp,/images/packs/higgsfield.webp}',3),
 ('streaming','Streaming','#ef4444','{/images/packs/netflix.webp,/images/packs/youtube-coin.png}',4),
 ('music','Music','#22c55e','{/images/packs/spotify.webp,/images/packs/youtube-coin.png}',5),
 ('gift-cards','Gift cards','#8b5cf6','{/images/packs/v-bucks.png,/images/packs/figma.webp,/images/packs/ps5.png}',6)
on conflict (id) do nothing;

-- Part 6: categories (what you sell) are separate from home stat cards (how some are shown)
alter table categories alter column color_from drop not null;
alter table categories alter column icons set default '{}';
create table if not exists home_cards(category_id text primary key references categories(id),label text not null,color_from text not null,color_to text not null default 'transparent',icons text[] not null,position int not null default 0,active boolean not null default true);
alter table home_cards enable row level security;
drop policy if exists "public read" on home_cards;
create policy "public read" on home_cards for select using(active);
-- copies your current cards once, only while the new table is empty
insert into home_cards(category_id,label,color_from,color_to,icons,position,active)
 select id,label,color_from,color_to,icons,position,active from categories
 where color_from is not null and cardinality(icons)>0 and not exists(select 1 from home_cards);
