export function DashboardHeader() {
  return (
    <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 border-b border-zinc-900 pb-8 text-white gap-4">
      <div>
        <h1 className="text-3xl font-black uppercase tracking-tighter italic">
          ATLAS HOUSE{" "}
          <span className="text-amber-500 font-light tracking-widest ml-2">
            Terminal
          </span>
        </h1>
        <p className="text-zinc-600 text-[10px] tracking-[0.5em] mt-1 font-bold">
          LIVE SERVICE MONITOR
        </p>
      </div>
      <div className="flex gap-6 text-[10px] font-black tracking-widest uppercase bg-zinc-900/30 px-6 py-3 rounded-full border border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full" /> Free
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />{" "}
          Alert
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-amber-500 rounded-full" /> Occupied
        </div>
      </div>
    </header>
  );
}
