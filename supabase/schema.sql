-- ============================================================
-- ATLAS HOUSE CRM — Database Schema
-- Restaurant ordering system with QR-code table service
-- ============================================================

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ============================================================
-- 1. TABLES (Restaurant tables / stations with QR codes)
-- ============================================================
create table tables (
  id          uuid primary key default uuid_generate_v4(),
  number      smallint not null unique,
  label       text generated always as ('Table ' || lpad(number::text, 2, '0')) stored,
  qr_code     text,
  status      text not null default 'free'
                check (status in ('free', 'occupied', 'alert')),
  created_at  timestamptz not null default now()
);

comment on table tables is 'Physical restaurant tables/stations, each with a unique QR code.';

-- Seed the default 10 tables
insert into tables (number) values
  (1),(2),(3),(4),(5),(6),(7),(8),(9),(10);

-- ============================================================
-- 2. MENU CATEGORIES
-- ============================================================
create table menu_categories (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  sort_order  smallint not null default 0,
  created_at  timestamptz not null default now()
);

comment on table menu_categories is 'Groupings for menu items (e.g. Drinks, Mains, Desserts).';

-- ============================================================
-- 3. MENU ITEMS
-- ============================================================
create table menu_items (
  id            uuid primary key default uuid_generate_v4(),
  category_id   uuid references menu_categories(id) on delete set null,
  name          text not null,
  description   text,
  price         numeric(10,2) not null check (price >= 0),
  image_url     text,
  available     boolean not null default true,
  sort_order    smallint not null default 0,
  created_at    timestamptz not null default now()
);

comment on table menu_items is 'Individual products on the menu with price and optional image.';

-- ============================================================
-- 4. ORDERS
-- ============================================================
create table orders (
  id            uuid primary key default uuid_generate_v4(),
  table_id      uuid not null references tables(id) on delete cascade,
  status        text not null default 'pending'
                  check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  type          text not null default 'dine_in'
                  check (type in ('dine_in', 'call_staff', 'bill_card', 'bill_cash')),
  total_amount  numeric(10,2) not null default 0,
  vip_code      text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

comment on table orders is 'Customer orders and service requests tied to a table.';

-- Auto-update updated_at on row change
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger orders_updated_at
  before update on orders
  for each row execute function update_updated_at();

-- ============================================================
-- 5. ORDER ITEMS (line items within an order)
-- ============================================================
create table order_items (
  id            uuid primary key default uuid_generate_v4(),
  order_id      uuid not null references orders(id) on delete cascade,
  menu_item_id  uuid not null references menu_items(id) on delete restrict,
  quantity      smallint not null default 1 check (quantity > 0),
  unit_price    numeric(10,2) not null check (unit_price >= 0),
  created_at    timestamptz not null default now()
);

comment on table order_items is 'Individual line items in an order, with a price snapshot at time of ordering.';

-- ============================================================
-- INDEXES
-- ============================================================
create index idx_menu_items_category  on menu_items(category_id);
create index idx_menu_items_available on menu_items(available) where available = true;
create index idx_orders_table         on orders(table_id);
create index idx_orders_status        on orders(status);
create index idx_order_items_order    on order_items(order_id);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- Enable RLS on all tables
alter table tables          enable row level security;
alter table menu_categories enable row level security;
alter table menu_items      enable row level security;
alter table orders          enable row level security;
alter table order_items     enable row level security;

-- ----------------------------------------
-- TABLES (restaurant tables)
-- ----------------------------------------
-- Everyone can read table info (needed for QR-code lookup)
create policy "Tables are viewable by everyone"
  on tables for select
  using (true);

-- Only authenticated staff can modify tables
create policy "Staff can manage tables"
  on tables for all
  to authenticated
  using (true)
  with check (true);

-- ----------------------------------------
-- MENU CATEGORIES
-- ----------------------------------------
-- Public read access
create policy "Menu categories are viewable by everyone"
  on menu_categories for select
  using (true);

-- Only authenticated staff can manage categories
create policy "Staff can manage menu categories"
  on menu_categories for all
  to authenticated
  using (true)
  with check (true);

-- ----------------------------------------
-- MENU ITEMS — readable by everyone (public)
-- ----------------------------------------
create policy "Menu items are viewable by everyone"
  on menu_items for select
  using (true);

-- Only authenticated staff can manage menu items
create policy "Staff can manage menu items"
  on menu_items for all
  to authenticated
  using (true)
  with check (true);

-- ----------------------------------------
-- ORDERS — created by anyone, viewable by staff only
-- ----------------------------------------
-- Anyone (including anonymous guests via QR code) can place orders
create policy "Anyone can create orders"
  on orders for insert
  with check (true);

-- Only authenticated staff can view all orders
create policy "Staff can view all orders"
  on orders for select
  to authenticated
  using (true);

-- MVP: allow anon to read orders (dashboard has no auth yet)
-- TODO: remove once Supabase Auth is wired up
create policy "Anon can view orders (MVP)"
  on orders for select
  to anon
  using (true);

-- Only authenticated staff can update order status
create policy "Staff can update orders"
  on orders for update
  to authenticated
  using (true)
  with check (true);

-- MVP: allow anon to update orders (dashboard has no auth yet)
-- TODO: remove once Supabase Auth is wired up
create policy "Anon can update orders (MVP)"
  on orders for update
  to anon
  using (true)
  with check (true);

-- ----------------------------------------
-- ORDER ITEMS — follow the same pattern as orders
-- ----------------------------------------
create policy "Anyone can create order items"
  on order_items for insert
  with check (true);

create policy "Staff can view all order items"
  on order_items for select
  to authenticated
  using (true);

-- MVP: allow anon to read order items (dashboard has no auth yet)
-- TODO: remove once Supabase Auth is wired up
create policy "Anon can view order items (MVP)"
  on order_items for select
  to anon
  using (true);
