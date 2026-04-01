import { create } from "zustand";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  size?: string;
  color?: string;
  quantity: number;
}

interface CartPayload {
  id: string;
  name: string;
  price: number;
  image: string;
  size?: string;
  color?: string;
}

interface CartStore {
  items: CartItem[];
  totalCount: number;
  addItem: (product: CartPayload) => void;
  removeItem: (id: string, size?: string, color?: string) => void;
  updateQuantity: (id: string, quantity: number, size?: string, color?: string) => void;
}

function itemKey(item: { id: string; size?: string; color?: string }) {
  return `${item.id}::${item.size ?? ""}::${item.color ?? ""}`;
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  totalCount: 0,

  addItem: (product) =>
    set((state) => {
      const targetKey = itemKey(product);
      const existing = state.items.find((i) => itemKey(i) === targetKey);
      const next = existing
        ? state.items.map((i) =>
            itemKey(i) === targetKey ? { ...i, quantity: i.quantity + 1 } : i
          )
        : [
            ...state.items,
            {
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.image,
              size: product.size,
              color: product.color,
              quantity: 1,
            },
          ];
      return { items: next, totalCount: next.reduce((s, i) => s + i.quantity, 0) };
    }),

  removeItem: (id, size, color) =>
    set((state) => {
      const targetKey = itemKey({ id, size, color });
      const next = state.items.filter((i) => itemKey(i) !== targetKey);
      return { items: next, totalCount: next.reduce((s, i) => s + i.quantity, 0) };
    }),

  updateQuantity: (id, quantity, size, color) =>
    set((state) => {
      const targetKey = itemKey({ id, size, color });
      if (quantity <= 0) {
        const next = state.items.filter((i) => itemKey(i) !== targetKey);
        return { items: next, totalCount: next.reduce((s, i) => s + i.quantity, 0) };
      }
      const next = state.items.map((i) =>
        itemKey(i) === targetKey ? { ...i, quantity } : i,
      );
      return { items: next, totalCount: next.reduce((s, i) => s + i.quantity, 0) };
    }),
}));
