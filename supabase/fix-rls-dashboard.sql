-- ============================================================
-- FIX: Allow anon users to SELECT orders and order_items
-- Reason: No auth flow exists yet, so the admin dashboard
--         runs as anon and gets zero rows from the current
--         authenticated-only SELECT policies.
--
-- TODO: Remove these two policies once Supabase Auth is wired
--       up and staff members log in as authenticated users.
-- ============================================================

-- Orders: let anon read all orders (dashboard initial load + refetch)
create policy "Anon can view orders (MVP)"
  on orders for select
  to anon
  using (true);

-- Order items: let anon read all order items (joined in dashboard query)
create policy "Anon can view order items (MVP)"
  on order_items for select
  to anon
  using (true);
