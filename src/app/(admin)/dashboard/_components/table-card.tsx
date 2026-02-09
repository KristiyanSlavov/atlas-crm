"use client";

import { createClient } from "@/utils/supabase/client";
import { OrderRow } from "./order-row";
import type { TableWithOrders } from "@/lib/types";

interface TableCardProps {
  table: TableWithOrders;
  onAction: () => Promise<void>;
}

export function TableCard({ table, onAction }: TableCardProps) {
  const supabase = createClient();
  const orders = table.orders;

  // Only consider non-cancelled orders for status
  const activeOrders = orders.filter((o) => o.status !== "cancelled");

  const hasPending = activeOrders.some((o) => o.status === "pending");
  const hasActivity = activeOrders.length > 0;
  const isBillPaid = activeOrders.some(
    (o) =>
      o.status === "completed" &&
      (o.type === "bill_card" || o.type === "bill_cash")
  );

  let statusLabel = "FREE";
  let canReset = false;

  if (hasPending) {
    statusLabel = "ALERT";
  } else if (hasActivity) {
    statusLabel = "OCCUPIED";
    if (isBillPaid) canReset = true;
  }

  const runningTotal = activeOrders
    .filter((o) => o.type === "dine_in")
    .reduce((sum, o) => sum + Number(o.total_amount), 0);

  async function resolveOrder(orderId: string) {
    await supabase
      .from("orders")
      .update({ status: "completed" })
      .eq("id", orderId);
    await onAction();
  }

  async function resetTable() {
    if (
      !confirm(
        `Are you sure you want to clear all data for ${table.label}?`
      )
    )
      return;

    const orderIds = activeOrders.map((o) => o.id);
    if (orderIds.length > 0) {
      await supabase
        .from("orders")
        .update({ status: "cancelled" })
        .in("id", orderIds);
    }
    await onAction();
  }

  const borderColor =
    statusLabel === "ALERT"
      ? "border-red-500"
      : statusLabel === "OCCUPIED"
        ? "border-amber-500"
        : "border-emerald-500";

  const headerBg =
    statusLabel === "ALERT"
      ? "bg-red-500/20 text-red-500"
      : statusLabel === "OCCUPIED"
        ? "bg-amber-500/10 text-amber-500"
        : "bg-emerald-500/10 text-emerald-500";

  return (
    <div
      className={`bg-[#0c0c0c] border ${borderColor} rounded-[28px] overflow-hidden flex flex-col min-h-[350px] transition-all duration-400`}
    >
      <div
        className={`p-4 flex justify-between items-center border-b border-zinc-900 ${headerBg}`}
      >
        <span className="font-black text-sm tracking-tighter">
          {table.label}
        </span>
        <span className="text-[8px] font-black tracking-[0.2em]">
          {statusLabel}
        </span>
      </div>

      <div className="flex-grow overflow-y-auto overflow-x-hidden">
        {activeOrders.length > 0 ? (
          activeOrders.map((order) => (
            <OrderRow
              key={order.id}
              order={order}
              onResolve={() => resolveOrder(order.id)}
            />
          ))
        ) : (
          <div className="p-10 text-center text-[9px] text-zinc-800 uppercase tracking-widest italic">
            Ready to host
          </div>
        )}
      </div>

      <div className="p-4 bg-zinc-950 border-t border-zinc-900 mt-auto">
        <div
          className={`flex justify-between items-center ${canReset ? "mb-4" : ""}`}
        >
          <span className="text-[9px] text-zinc-600 uppercase font-black">
            Running Bill
          </span>
          <span className="text-lg font-black text-white font-mono tracking-tighter">
            {runningTotal.toFixed(2)} lv
          </span>
        </div>
        {canReset && (
          <button
            onClick={resetTable}
            className="w-full py-4 bg-emerald-600 text-white text-[9px] font-black rounded-2xl uppercase tracking-[0.2em] shadow-xl shadow-emerald-900/30 hover:bg-emerald-500 transition"
          >
            Reset Station
          </button>
        )}
      </div>
    </div>
  );
}
