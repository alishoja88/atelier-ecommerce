import { describe, it, expect, beforeEach } from "vitest";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";

const PRODUCT_A = { id: "1", name: "Tee", price: 25, image: "/a.jpg" };
const PRODUCT_B = { id: "2", name: "Hoodie", price: 60, image: "/b.jpg" };
const PRODUCT_C = { id: "3", name: "Jacket", price: 120, image: "/c.jpg" };

describe("cartStore", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [], totalCount: 0 });
  });

  it("starts with empty cart", () => {
    const { items, totalCount } = useCartStore.getState();
    expect(items).toHaveLength(0);
    expect(totalCount).toBe(0);
  });

  it("adds item to cart", () => {
    useCartStore.getState().addItem(PRODUCT_A);
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].name).toBe("Tee");
    expect(items[0].quantity).toBe(1);
  });

  it("increments quantity when same item added", () => {
    const { addItem } = useCartStore.getState();
    addItem(PRODUCT_A);
    addItem(PRODUCT_A);
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
  });

  it("treats same product with different size/color as separate items", () => {
    const { addItem } = useCartStore.getState();
    addItem({ ...PRODUCT_A, size: "S", color: "red" });
    addItem({ ...PRODUCT_A, size: "M", color: "red" });
    expect(useCartStore.getState().items).toHaveLength(2);
  });

  it("removes item from cart", () => {
    const { addItem, removeItem } = useCartStore.getState();
    addItem(PRODUCT_A);
    addItem(PRODUCT_B);
    removeItem("1");
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].id).toBe("2");
  });

  it("calculates totalCount correctly", () => {
    const { addItem } = useCartStore.getState();
    addItem(PRODUCT_A);
    addItem(PRODUCT_B);
    addItem(PRODUCT_C);
    expect(useCartStore.getState().totalCount).toBe(3);
  });

  it("calculates totalCount with multiple quantities", () => {
    const { addItem } = useCartStore.getState();
    addItem(PRODUCT_A);
    addItem(PRODUCT_A);
    addItem(PRODUCT_B);
    expect(useCartStore.getState().totalCount).toBe(3);
  });

  it("updateQuantity changes item quantity", () => {
    const { addItem, updateQuantity } = useCartStore.getState();
    addItem(PRODUCT_A);
    updateQuantity("1", 5);
    expect(useCartStore.getState().items[0].quantity).toBe(5);
    expect(useCartStore.getState().totalCount).toBe(5);
  });

  it("updateQuantity with 0 removes the item", () => {
    const { addItem, updateQuantity } = useCartStore.getState();
    addItem(PRODUCT_A);
    updateQuantity("1", 0);
    expect(useCartStore.getState().items).toHaveLength(0);
    expect(useCartStore.getState().totalCount).toBe(0);
  });
});

describe("wishlistStore", () => {
  beforeEach(() => {
    useWishlistStore.setState({ ids: new Set<string>() });
  });

  it("starts with empty wishlist", () => {
    expect(useWishlistStore.getState().ids.size).toBe(0);
  });

  it("adds product id to wishlist on toggle", () => {
    useWishlistStore.getState().toggle("42");
    expect(useWishlistStore.getState().ids.has("42")).toBe(true);
  });

  it("removes product id on second toggle", () => {
    const { toggle } = useWishlistStore.getState();
    toggle("42");
    toggle("42");
    expect(useWishlistStore.getState().ids.has("42")).toBe(false);
  });

  it("isWishlisted returns true for saved items", () => {
    useWishlistStore.getState().toggle("7");
    expect(useWishlistStore.getState().isWishlisted("7")).toBe(true);
  });

  it("isWishlisted returns false for unsaved items", () => {
    expect(useWishlistStore.getState().isWishlisted("99")).toBe(false);
  });
});
