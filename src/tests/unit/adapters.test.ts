import { describe, it, expect } from "vitest";
import { adaptProduct, adaptProductDetail } from "@/lib/adapters";
import type { ApiProduct } from "@/types/api";

function makeApiProduct(overrides: Partial<ApiProduct> = {}): ApiProduct {
  return {
    id: 1,
    title: "Classic Cotton Tee",
    price: 100,
    discountPercentage: 5,
    rating: 4.2,
    stock: 50,
    category: "mens-shirts",
    thumbnail: "/thumb.jpg",
    images: ["/img1.jpg", "/img2.jpg", "/img3.jpg", "/img4.jpg", "/img5.jpg"],
    description: "A comfortable cotton t-shirt.",
    brand: "TestBrand",
    reviews: [
      { rating: 5, comment: "Great!", date: "2025-01-01", reviewerName: "Alice" },
      { rating: 4, comment: "Good.", date: "2025-01-02", reviewerName: "Bob" },
    ],
    ...overrides,
  };
}

describe("adaptProduct", () => {
  it("converts API product to app Product type", () => {
    const result = adaptProduct(makeApiProduct());
    expect(result).toHaveProperty("id", "1");
    expect(result).toHaveProperty("name", "Classic Cotton Tee");
    expect(result).toHaveProperty("image", "/thumb.jpg");
    expect(result).toHaveProperty("category");
    expect(result).toHaveProperty("price");
    expect(result).toHaveProperty("badge");
    expect(result).toHaveProperty("rating");
  });

  it("assigns Sale badge when discountPercentage >= 15", () => {
    const result = adaptProduct(makeApiProduct({ discountPercentage: 20 }));
    expect(result.badge).toBe("Sale");
  });

  it("assigns New badge when rating >= 4.8", () => {
    const result = adaptProduct(makeApiProduct({ rating: 4.9, discountPercentage: 5 }));
    expect(result.badge).toBe("New");
  });

  it("assigns Trending badge when stock <= 10", () => {
    const result = adaptProduct(makeApiProduct({ stock: 5, rating: 4.0, discountPercentage: 5 }));
    expect(result.badge).toBe("Trending");
  });

  it("assigns null badge for normal products", () => {
    const result = adaptProduct(makeApiProduct({ discountPercentage: 5, rating: 4.2, stock: 50 }));
    expect(result.badge).toBeNull();
  });

  it("calculates discounted price correctly", () => {
    const result = adaptProduct(makeApiProduct({ price: 200, discountPercentage: 25 }));
    expect(result.price).toBe(150);
  });

  it("sets originalPrice only for sale products", () => {
    const sale = adaptProduct(makeApiProduct({ price: 200, discountPercentage: 20 }));
    expect(sale.originalPrice).toBe(200);

    const normal = adaptProduct(makeApiProduct({ price: 200, discountPercentage: 5 }));
    expect(normal.originalPrice).toBeUndefined();
  });

  it("formats category from slug to title case", () => {
    const result = adaptProduct(makeApiProduct({ category: "womens-dresses" }));
    expect(result.category).toBe("Womens Dresses");
  });
});

describe("adaptProductDetail", () => {
  it("includes all Product fields", () => {
    const result = adaptProductDetail(makeApiProduct());
    expect(result).toHaveProperty("id");
    expect(result).toHaveProperty("name");
    expect(result).toHaveProperty("price");
    expect(result).toHaveProperty("badge");
    expect(result).toHaveProperty("category");
  });

  it("adds description, images, rating, reviews", () => {
    const result = adaptProductDetail(makeApiProduct());
    expect(result.description).toBe("A comfortable cotton t-shirt.");
    expect(result.rating).toBe(4.2);
    expect(result.reviewCount).toBe(2);
    expect(result.reviews).toHaveLength(2);
    expect(result.reviews[0]).toHaveProperty("name", "Alice");
  });

  it("limits images to 4 items", () => {
    const result = adaptProductDetail(makeApiProduct());
    expect(result.images.length).toBeLessThanOrEqual(4);
  });

  it("uses real rating from API", () => {
    const result = adaptProductDetail(makeApiProduct({ rating: 3.7 }));
    expect(result.rating).toBe(3.7);
  });

  it("derives sizes based on category when not provided", () => {
    const shirt = adaptProductDetail(makeApiProduct({ category: "mens-shirts" }));
    expect(shirt.sizes).toEqual(["S", "M", "L", "XL"]);

    const fragrance = adaptProductDetail(makeApiProduct({ category: "fragrances" }));
    expect(fragrance.sizes).toEqual(["50 ml", "100 ml"]);

    const shoes = adaptProductDetail(makeApiProduct({ category: "mens-shoes" }));
    expect(shoes.sizes).toEqual(["38", "39", "40", "41", "42"]);

    const other = adaptProductDetail(makeApiProduct({ category: "smartphones" }));
    expect(other.sizes).toEqual(["One size"]);
  });

  it("uses API sizes when provided", () => {
    const result = adaptProductDetail(makeApiProduct({ sizes: ["XS", "S"] }));
    expect(result.sizes).toEqual(["XS", "S"]);
  });
});
