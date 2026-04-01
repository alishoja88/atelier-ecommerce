import { create } from "zustand";

interface WishlistStore {
  ids: Set<string>;
  toggle: (id: string) => void;
  isWishlisted: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistStore>((set, get) => ({
  ids: new Set<string>(),

  toggle: (id) =>
    set((state) => {
      const next = new Set(state.ids);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return { ids: next };
    }),

  isWishlisted: (id) => get().ids.has(id),
}));
