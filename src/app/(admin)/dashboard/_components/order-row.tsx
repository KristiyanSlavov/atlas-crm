"use client";

import { Check } from "lucide-react";
import type { OrderWithItems } from "@/lib/types";

interface OrderRowProps {
  order: OrderWithItems;
  onResolve: () => void;
}

const typeLabels: Record<string, string> = {
  dine_in: "NEW ORDER",
  call_staff: "CALL STAFF",
  bill_card: "BILL (CARD)",
  bill_cash: "BILL (CASH)",
};

const typeIcons: Record<string, string> = {
  dine_in: "\u{1F37D}\u{FE0F}",
  call_staff: "\u{1F514}",
  bill_card: "\u{1F4B3}",
  bill_cash: "\u{1F4B3}",
};

export function OrderRow({ order, onResolve }: OrderRowProps) {
  const isPending = order.status === "pending";
  const time = new Date(order.created_at).toLocaleTimeString("bg-BG", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const details =
    order.type === "dine_in" && order.order_items?.length > 0
      ? order.order_items
          .map(
            (item) =>
              `${item.quantity}x ${item.menu_items?.name ?? "Unknown"}`
          )
          .join(", ")
      : null;

  return (
    <div
      className={`p-4 border-b border-zinc-900 transition-all ${
        isPending ? "bg-zinc-900/50" : "opacity-30"
      }`}
    >
      <div className="flex justify-between items-start mb-1">
        <span className="text-[8px] font-mono text-zinc-600">{time}</span>
        {isPending ? (
          <button
            onClick={onResolve}
            className="px-4 py-1.5 bg-amber-500 text-black font-black text-[10px] rounded-lg uppercase tracking-tighter hover:bg-white hover:scale-105 transition"
          >
            OK
          </button>
        ) : (
          <Check className="w-4 h-4 text-emerald-500" />
        )}
      </div>
      <p className="text-[10px] font-black text-white uppercase tracking-tighter">
        {typeIcons[order.type] ?? ""} {typeLabels[order.type] ?? order.type}
      </p>
      {details && (
        <p className="text-[9px] text-zinc-400 italic mt-0.5 leading-tight">
          {details}
        </p>
      )}
      {order.type === "dine_in" && Number(order.total_amount) > 0 && (
        <p className="text-[9px] text-amber-500/70 font-mono mt-1">
          {Number(order.total_amount).toFixed(2)} lv
        </p>
      )}
    </div>
  );
}
