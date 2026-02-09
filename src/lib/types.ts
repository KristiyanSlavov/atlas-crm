export interface Table {
  id: string;
  number: number;
  label: string;
  qr_code: string | null;
  status: "free" | "occupied" | "alert";
  created_at: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  sort_order: number;
  created_at: string;
}

export interface MenuItem {
  id: string;
  category_id: string | null;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  available: boolean;
  sort_order: number;
  created_at: string;
}

export interface Order {
  id: string;
  table_id: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  type: "dine_in" | "call_staff" | "bill_card" | "bill_cash";
  total_amount: number;
  vip_code: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  menu_item_id: string;
  quantity: number;
  unit_price: number;
  created_at: string;
}

export interface OrderItemWithMenu extends OrderItem {
  menu_items: { name: string };
}

export interface OrderWithItems extends Order {
  order_items: OrderItemWithMenu[];
}

export interface TableWithOrders extends Table {
  orders: OrderWithItems[];
}
