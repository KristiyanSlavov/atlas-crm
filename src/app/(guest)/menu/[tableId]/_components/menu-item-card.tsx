"use client";

import Image from "next/image";
import { useCart } from "@/context/cart-context";
import { Minus, Plus } from "lucide-react";
import type { MenuItem } from "@/lib/types";

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { items, addItem, removeItem } = useCart();
  const quantity = items.get(item.id)?.quantity ?? 0;

  return (
    <div className="p-6 rounded-[2rem] flex items-center justify-between animate-fade bg-white/[0.03] backdrop-blur-lg border border-zinc-900/50">
      <div className="flex items-center gap-4 flex-1 min-w-0">
        {item.image_url && (
          <Image
            src={item.image_url}
            alt={item.name}
            width={85}
            height={85}
            className="w-[85px] h-[85px] object-cover rounded-2xl bg-zinc-900 border border-amber-500/5 shrink-0"
            unoptimized
          />
        )}
        <div className="min-w-0">
          <h3 className="font-bold text-white text-[13px] uppercase tracking-widest leading-tight">
            {item.name}
          </h3>
          {item.description && (
            <p className="text-[10px] text-zinc-500 mt-2 leading-relaxed font-medium lowercase italic line-clamp-2">
              {item.description}
            </p>
          )}
          <p className="text-[12px] mt-3 font-black text-amber-500 font-mono tracking-tighter italic">
            {Number(item.price).toFixed(2)} LV
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 bg-black/40 p-2 rounded-2xl border border-white/5 shrink-0 ml-4">
        {quantity > 0 && (
          <>
            <button
              onClick={() => removeItem(item.id)}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-800 text-white active:scale-95 transition-transform"
            >
              <Minus className="w-4 h-4 opacity-50" />
            </button>
            <span className="text-white font-black text-sm w-4 text-center">
              {quantity}
            </span>
          </>
        )}
        <button
          onClick={() => addItem(item)}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-yellow-200 text-black font-black active:scale-95 transition-transform"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
