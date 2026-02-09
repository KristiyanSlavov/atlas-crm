"use client";

import { createClient } from "@/utils/supabase/client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CreditCard, Banknote } from "lucide-react";

interface PaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tableId: string;
  vipCode: string | null;
}

export function PaymentModal({
  open,
  onOpenChange,
  tableId,
  vipCode,
}: PaymentModalProps) {
  const supabase = createClient();

  async function requestBill(method: "bill_card" | "bill_cash") {
    const { error } = await supabase.from("orders").insert({
      table_id: tableId,
      type: method,
      status: "pending",
      total_amount: 0,
      vip_code: vipCode,
    });

    if (!error) {
      onOpenChange(false);
      alert("Staff is coming!");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0c0c0c] border-amber-500/20 rounded-3xl max-w-sm [&>button]:text-zinc-500">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-white text-center uppercase tracking-[0.2em]">
            Settlement
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          <button
            onClick={() => requestBill("bill_card")}
            className="w-full py-5 rounded-2xl font-black uppercase text-[10px] tracking-widest active:scale-95 transition bg-gradient-to-br from-amber-500 to-yellow-200 text-black flex items-center justify-center gap-2"
          >
            <CreditCard className="w-4 h-4" />
            Pay with Card
          </button>
          <button
            onClick={() => requestBill("bill_cash")}
            className="w-full py-5 rounded-2xl border border-zinc-800 text-white font-black uppercase text-[10px] tracking-widest active:scale-95 transition flex items-center justify-center gap-2"
          >
            <Banknote className="w-4 h-4" />
            Pay with Cash
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
