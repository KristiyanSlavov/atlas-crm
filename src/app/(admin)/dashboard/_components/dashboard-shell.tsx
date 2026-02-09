"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/utils/supabase/client";
import { DashboardHeader } from "./dashboard-header";
import { TableCard } from "./table-card";
import type { Table, OrderWithItems, TableWithOrders } from "@/lib/types";

interface DashboardShellProps {
  initialTables: TableWithOrders[];
}

export function DashboardShell({ initialTables }: DashboardShellProps) {
  const [tables, setTables] = useState(initialTables);
  const supabase = createClient();

  const refetchData = useCallback(async () => {
    const { data: tablesData } = await supabase
      .from("tables")
      .select("*")
      .order("number");

    const { data: ordersData } = await supabase
      .from("orders")
      .select(`*, order_items (*, menu_items ( name ))`)
      .order("created_at", { ascending: true });

    if (tablesData && ordersData) {
      const ordersByTable = new Map<string, OrderWithItems[]>();
      ordersData.forEach((order) => {
        const tableOrders = ordersByTable.get(order.table_id) ?? [];
        tableOrders.push(order as OrderWithItems);
        ordersByTable.set(order.table_id, tableOrders);
      });

      setTables(
        (tablesData as Table[]).map((table) => ({
          ...table,
          orders: ordersByTable.get(table.id) ?? [],
        }))
      );
    }
  }, [supabase]);

  useEffect(() => {
    const channel = supabase
      .channel("dashboard-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "orders" },
        () => {
          refetchData();
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "order_items" },
        () => {
          refetchData();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, refetchData]);

  return (
    <div className="min-h-screen bg-[#050505] p-8">
      <DashboardHeader />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {tables.map((table) => (
          <TableCard key={table.id} table={table} onAction={refetchData} />
        ))}
      </div>
    </div>
  );
}
