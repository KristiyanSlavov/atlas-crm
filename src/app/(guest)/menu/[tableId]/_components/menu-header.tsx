"use client";

import type { Table } from "@/lib/types";

interface MenuHeaderProps {
  table: Table;
  vipCode: string | null;
}

export function MenuHeader({ table, vipCode }: MenuHeaderProps) {
  return (
    <header className="p-8 text-center bg-zinc-950 border-b border-zinc-900">
      <h1 className="font-serif text-3xl mb-1 tracking-[0.2em] uppercase text-white font-bold">
        ATLAS HOUSE
      </h1>
      <div className="text-[9px] tracking-[0.4em] text-zinc-500 uppercase font-black mt-2">
        ATLAS HOUSE &bull; {table.label}
      </div>
      {vipCode && (
        <div className="mt-4 py-1.5 px-5 bg-amber-500/10 border border-amber-500/20 rounded-full text-[9px] text-amber-500 font-black uppercase tracking-[0.2em] animate-pulse inline-block">
          VIP MEMBER ACTIVE
        </div>
      )}
    </header>
  );
}
