-- ============================================================
-- ATLAS HOUSE CRM — Seed Data
-- Run this AFTER schema.sql (which already creates 10 tables)
-- ============================================================

-- 1. CATEGORIES
insert into menu_categories (id, name, sort_order) values
  ('a1111111-0000-0000-0000-000000000001', 'Starters',  1),
  ('a1111111-0000-0000-0000-000000000002', 'Main',      2),
  ('a1111111-0000-0000-0000-000000000003', 'Drinks',    3);

-- 2. MENU ITEMS (5 items across the 3 categories)
insert into menu_items (category_id, name, description, price, image_url, sort_order) values
  (
    'a1111111-0000-0000-0000-000000000001',
    'Bruschetta',
    'Toasted ciabatta with fresh tomatoes, basil and extra virgin olive oil',
    8.50,
    'https://placehold.co/400',
    1
  ),
  (
    'a1111111-0000-0000-0000-000000000001',
    'Truffle Fries',
    'Hand-cut fries tossed in truffle oil and parmesan',
    12.00,
    'https://placehold.co/400',
    2
  ),
  (
    'a1111111-0000-0000-0000-000000000002',
    'Wagyu Burger',
    'Premium wagyu patty, aged cheddar, caramelised onion, brioche bun',
    28.00,
    'https://placehold.co/400',
    3
  ),
  (
    'a1111111-0000-0000-0000-000000000002',
    'Grilled Salmon',
    'Atlantic salmon fillet, asparagus, lemon butter sauce',
    32.00,
    'https://placehold.co/400',
    4
  ),
  (
    'a1111111-0000-0000-0000-000000000003',
    'Espresso Martini',
    'Vodka, fresh espresso, coffee liqueur, vanilla',
    16.00,
    'https://placehold.co/400',
    5
  );
