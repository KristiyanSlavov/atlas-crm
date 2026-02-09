"use client";

import {
  createContext,
  useContext,
  useReducer,
  type ReactNode,
} from "react";
import type { MenuItem } from "@/lib/types";

interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

interface CartState {
  items: Map<string, CartItem>;
}

type CartAction =
  | { type: "ADD_ITEM"; menuItem: MenuItem }
  | { type: "REMOVE_ITEM"; menuItemId: string }
  | { type: "CLEAR" };

interface CartContextType {
  items: Map<string, CartItem>;
  addItem: (item: MenuItem) => void;
  removeItem: (menuItemId: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
  const newItems = new Map(state.items);

  switch (action.type) {
    case "ADD_ITEM": {
      const existing = newItems.get(action.menuItem.id);
      if (existing) {
        newItems.set(action.menuItem.id, {
          ...existing,
          quantity: existing.quantity + 1,
        });
      } else {
        newItems.set(action.menuItem.id, {
          menuItem: action.menuItem,
          quantity: 1,
        });
      }
      return { items: newItems };
    }
    case "REMOVE_ITEM": {
      const existing = newItems.get(action.menuItemId);
      if (existing) {
        if (existing.quantity <= 1) {
          newItems.delete(action.menuItemId);
        } else {
          newItems.set(action.menuItemId, {
            ...existing,
            quantity: existing.quantity - 1,
          });
        }
      }
      return { items: newItems };
    }
    case "CLEAR":
      return { items: new Map() };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: new Map() });

  const totalItems = Array.from(state.items.values()).reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = Array.from(state.items.values()).reduce(
    (sum, item) => sum + Number(item.menuItem.price) * item.quantity,
    0
  );

  return (
    <CartContext value={{
      items: state.items,
      addItem: (menuItem) => dispatch({ type: "ADD_ITEM", menuItem }),
      removeItem: (menuItemId) =>
        dispatch({ type: "REMOVE_ITEM", menuItemId }),
      clearCart: () => dispatch({ type: "CLEAR" }),
      totalItems,
      totalPrice,
    }}>
      {children}
    </CartContext>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
