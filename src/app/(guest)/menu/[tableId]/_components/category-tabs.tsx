"use client";

import type { MenuCategory } from "@/lib/types";

interface CategoryTabsProps {
  categories: MenuCategory[];
  activeCategory: string | null;
  onSelect: (categoryId: string | null) => void;
}

export function CategoryTabs({
  categories,
  activeCategory,
  onSelect,
}: CategoryTabsProps) {
  return (
    <div className="flex gap-2 p-5 pb-0 max-w-md mx-auto overflow-x-auto scrollbar-hide">
      <button
        onClick={() => onSelect(null)}
        className={`shrink-0 px-4 py-2 rounded-full text-[9px] font-black tracking-widest uppercase transition ${
          activeCategory === null
            ? "bg-amber-500 text-black"
            : "bg-zinc-900 text-zinc-400 border border-zinc-800"
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`shrink-0 px-4 py-2 rounded-full text-[9px] font-black tracking-widest uppercase transition ${
            activeCategory === cat.id
              ? "bg-amber-500 text-black"
              : "bg-zinc-900 text-zinc-400 border border-zinc-800"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
