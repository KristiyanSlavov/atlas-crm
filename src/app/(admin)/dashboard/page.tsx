import { createClient } from "@/utils/supabase/server";
import { DashboardShell } from "./_components/dashboard-shell";
import type { Table, OrderWithItems, TableWithOrders } from "@/lib/types";

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data: tables } = await supabase
    .from("tables")
    .select("*")
    .order("number");

  const { data: orders } = await supabase
    .from("orders")
    .select(
      `*,
      order_items (
        *,
        menu_items ( name )
      )`
    )
    .order("created_at", { ascending: true });

  const ordersByTable = new Map<string, OrderWithItems[]>();
  (orders ?? []).forEach((order) => {
    const tableOrders = ordersByTable.get(order.table_id) ?? [];
    tableOrders.push(order as OrderWithItems);
    ordersByTable.set(order.table_id, tableOrders);
  });

  const tablesWithOrders: TableWithOrders[] = ((tables as Table[]) ?? []).map(
    (table) => ({
      ...table,
      orders: ordersByTable.get(table.id) ?? [],
    })
  );

  return <DashboardShell initialTables={tablesWithOrders} />;
}
