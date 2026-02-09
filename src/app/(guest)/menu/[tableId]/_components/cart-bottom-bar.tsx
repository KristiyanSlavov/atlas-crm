"use client";

import { useState } from "react";
import { useCart } from "@/context/cart-context";
import { createClient } from "@/utils/supabase/client";
import { ShoppingBag } from "lucide-react";

interface CartBottomBarProps {
  tableId: string;
  vipCode: string | null;
}

export function CartBottomBar({ tableId, vipCode }: CartBottomBarProps) {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const supabase = createClient();

  if (totalItems === 0) return null;

  async function placeOrder() {
    setSubmitting(true);

    // Generate a client-side UUID so we can insert order + items
    // without needing a SELECT (which anon RLS blocks).
    const orderId = crypto.randomUUID();

    const { error: orderError } = await supabase.from("orders").insert({
      id: orderId,
      table_id: tableId,
      type: "dine_in",
      status: "pending",
      total_amount: totalPrice,
      vip_code: vipCode,
    });

    if (orderError) {
      alert("Failed to place order. Please try again.");
      setSubmitting(false);
      return;
    }

    const orderItems = Array.from(items.values()).map((cartItem) => ({
      order_id: orderId,
      menu_item_id: cartItem.menuItem.id,
      quantity: cartItem.quantity,
      unit_price: Number(cartItem.menuItem.price),
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(orderItems);

    if (itemsError) {
      alert("Failed to place order items. Please try again.");
      setSubmitting(false);
      return;
    }

    clearCart();
    setSubmitting(false);
    alert("Order Sent to Kitchen!");
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 p-6 z-50 bg-black/95 backdrop-blur-xl border-t border-zinc-900 shadow-[0_-20px_50px_rgba(0,0,0,0.8)] animate-fade">
      <div className="flex justify-between items-center max-w-md mx-auto">
        <div>
          <p className="text-[9px] text-zinc-500 uppercase font-black mb-1 tracking-widest flex items-center gap-1.5">
            <ShoppingBag className="w-3 h-3" />
            {totalItems} ITEMS IN CART
          </p>
          <p className="text-2xl text-white font-black tracking-tighter italic">
            {totalPrice.toFixed(2)} LV
          </p>
        </div>
        <button
          onClick={placeOrder}
          disabled={submitting}
          className="px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl active:scale-95 transition bg-gradient-to-br from-amber-500 to-yellow-200 text-black disabled:opacity-50"
        >
          {submitting ? "Sending..." : "Place Order"}
        </button>
      </div>
    </div>
  );
}
