import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";
import { GuestMenuShell } from "./_components/guest-menu-shell";
import type { Table, MenuCategory, MenuItem } from "@/lib/types";

export default async function MenuPage(props: {
  params: Promise<{ tableId: string }>;
  searchParams: Promise<{ vip?: string }>;
}) {
  const { tableId } = await props.params;
  const { vip } = await props.searchParams;
  const supabase = await createClient();

  const tableNumber = parseInt(tableId, 10);
  if (isNaN(tableNumber)) notFound();

  const { data: table } = await supabase
    .from("tables")
    .select("*")
    .eq("number", tableNumber)
    .single();

  if (!table) notFound();

  const [{ data: categories }, { data: menuItems }] = await Promise.all([
    supabase.from("menu_categories").select("*").order("sort_order"),
    supabase
      .from("menu_items")
      .select("*")
      .eq("available", true)
      .order("sort_order"),
  ]);

  return (
    <GuestMenuShell
      table={table as Table}
      categories={(categories as MenuCategory[]) ?? []}
      menuItems={(menuItems as MenuItem[]) ?? []}
      vipCode={vip ?? null}
    />
  );
}
