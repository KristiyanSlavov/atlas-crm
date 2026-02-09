"use client";

import { createClient } from "@/utils/supabase/client";
import { Bell, CreditCard } from "lucide-react";

interface QuickActionsProps {
  tableId: string;
  vipCode: string | null;
  onBillRequest: () => void;
}

export function QuickActions({
  tableId,
  vipCode,
  onBillRequest,
}: QuickActionsProps) {
  const supabase = createClient();

  async function callStaff() {
    const { error } = await supabase.from("orders").insert({
      table_id: tableId,
      type: "call_staff",
      status: "pending",
      total_amount: 0,
      vip_code: vipCode,
    });
    if (!error) alert("Staff notified!");
  }

  return (
    <div className="flex justify-around p-5 gap-3 max-w-md mx-auto">
      <button
        onClick={callStaff}
        className="flex-1 py-4 rounded-2xl text-[9px] font-black tracking-widest uppercase active:scale-95 transition text-white bg-white/[0.03] backdrop-blur-lg border border-amber-500/10 flex items-center justify-center gap-2"
      >
        <Bell className="w-3 h-3" />
        Staff
      </button>
      <button
        onClick={onBillRequest}
        className="flex-1 py-4 rounded-2xl text-[9px] font-black tracking-widest uppercase active:scale-95 transition text-white bg-white/[0.03] backdrop-blur-lg border border-amber-500/10 flex items-center justify-center gap-2"
      >
        <CreditCard className="w-3 h-3" />
        Bill
      </button>
    </div>
  );
}
