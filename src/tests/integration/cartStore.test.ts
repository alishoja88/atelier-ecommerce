import { describe, it, expect, beforeEach } from "vitest";
import { useCartStore } from "@/store/cartStore";

const PRODUCT_A = { id: "1", name: "Tee", price: 25, image: "/a.jpg" };
const PRODUCT_B = { id: "2", name: "Hoodie", price: 60, image: "/b.jpg" };
const PRODUCT_C = { id: "3", name: "Jacket", price: 120, image: "/c.jpg" };

describe("cart flow", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [], totalCount: 0 });
  });

  it("add → remove → totalCount is 0", () => {
    const { addItem, removeItem } = useCartStore.getState();
    addItem(PRODUCT_A);
    expect(useCartStore.getState().totalCount).toBe(1);
    removeItem("1");
    expect(useCartStore.getState().totalCount).toBe(0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("add same product twice → quantity is 2", () => {
    const { addItem } = useCartStore.getState();
    addItem(PRODUCT_A);
    addItem(PRODUCT_A);
    const { items, totalCount } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
    expect(totalCount).toBe(2);
  });

  it("add 3 different products → totalCount is 3", () => {
    const { addItem } = useCartStore.getState();
    addItem(PRODUCT_A);
    addItem(PRODUCT_B);
    addItem(PRODUCT_C);
    expect(useCartStore.getState().items).toHaveLength(3);
    expect(useCartStore.getState().totalCount).toBe(3);
  });

  it("remove one of three → totalCount is 2", () => {
    const { addItem, removeItem } = useCartStore.getState();
    addItem(PRODUCT_A);
    addItem(PRODUCT_B);
    addItem(PRODUCT_C);
    removeItem("2");
    expect(useCartStore.getState().items).toHaveLength(2);
    expect(useCartStore.getState().totalCount).toBe(2);
  });

  it("updateQuantity then remove → clean state", () => {
    const { addItem, updateQuantity, removeItem } = useCartStore.getState();
    addItem(PRODUCT_A);
    updateQuantity("1", 5);
    expect(useCartStore.getState().totalCount).toBe(5);
    removeItem("1");
    expect(useCartStore.getState().items).toHaveLength(0);
    expect(useCartStore.getState().totalCount).toBe(0);
  });
});
