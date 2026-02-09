import Link from "next/link";
import { UtensilsCrossed, LayoutDashboard } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-8">
      <h1 className="font-serif text-4xl text-white tracking-[0.2em] uppercase font-bold mb-2">
        ATLAS HOUSE
      </h1>
      <p className="text-[10px] text-zinc-600 uppercase tracking-[0.4em] font-black mb-12">
        Restaurant Management System
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        <Link
          href="/menu/1"
          className="flex-1 flex items-center justify-center gap-3 py-5 rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-200 text-black font-black uppercase text-[10px] tracking-widest active:scale-95 transition"
        >
          <UtensilsCrossed className="w-4 h-4" />
          Guest Menu
        </Link>
        <Link
          href="/dashboard"
          className="flex-1 flex items-center justify-center gap-3 py-5 rounded-2xl border border-zinc-800 text-white font-black uppercase text-[10px] tracking-widest hover:bg-zinc-900 active:scale-95 transition"
        >
          <LayoutDashboard className="w-4 h-4" />
          Staff Dashboard
        </Link>
      </div>
    </div>
  );
}
