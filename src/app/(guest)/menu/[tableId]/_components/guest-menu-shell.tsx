"use client";

import { useState } from "react";
import { CartProvider } from "@/context/cart-context";
import { MenuHeader } from "./menu-header";
import { QuickActions } from "./quick-actions";
import { CategoryTabs } from "./category-tabs";
import { MenuItemCard } from "./menu-item-card";
import { CartBottomBar } from "./cart-bottom-bar";
import { PaymentModal } from "./payment-modal";
import type { Table, MenuCategory, MenuItem } from "@/lib/types";

interface GuestMenuShellProps {
  table: Table;
  categories: MenuCategory[];
  menuItems: MenuItem[];
  vipCode: string | null;
}

export function GuestMenuShell({
  table,
  categories,
  menuItems,
  vipCode,
}: GuestMenuShellProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [paymentOpen, setPaymentOpen] = useState(false);

  const filteredItems = activeCategory
    ? menuItems.filter((item) => item.category_id === activeCategory)
    : menuItems;

  return (
    <CartProvider>
      <div className="min-h-screen bg-[#050505] pb-40">
        <MenuHeader table={table} vipCode={vipCode} />
        <QuickActions
          tableId={table.id}
          vipCode={vipCode}
          onBillRequest={() => setPaymentOpen(true)}
        />

        {categories.length > 0 && (
          <CategoryTabs
            categories={categories}
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
          />
        )}

        <main className="p-5 space-y-4 max-w-md mx-auto">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))
          ) : (
            <p className="text-center py-20 opacity-20 text-[10px] uppercase tracking-widest italic text-white">
              No items available
            </p>
          )}
        </main>

        <CartBottomBar tableId={table.id} vipCode={vipCode} />
        <PaymentModal
          open={paymentOpen}
          onOpenChange={setPaymentOpen}
          tableId={table.id}
          vipCode={vipCode}
        />
      </div>
    </CartProvider>
  );
}
