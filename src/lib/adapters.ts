import type { ApiProduct } from "@/types/api";
import type { Badge, Product, ProductDetail } from "@/types/product";

function assignBadge(p: ApiProduct): Badge {
  if (p.discountPercentage >= 15) return "Sale";
  if (p.rating >= 4.8) return "New";
  if (p.stock <= 10) return "Trending";
  return null;
}

function formatCategory(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function deriveSizes(p: ApiProduct): string[] {
  if (Array.isArray(p.sizes) && p.sizes.length > 0) return p.sizes;

  const category = p.category.toLowerCase();

  if (
    category.includes("shirt") ||
    category.includes("dress") ||
    category.includes("tops") ||
    category.includes("clothing")
  ) {
    return ["S", "M", "L", "XL"];
  }

  if (category.includes("fragrances") || category.includes("beauty") || category.includes("skin-care")) {
    return ["50 ml", "100 ml"];
  }

  if (category.includes("shoes")) {
    return ["38", "39", "40", "41", "42"];
  }

  return ["One size"];
}

function deriveColors(p: ApiProduct): string[] {
  if (Array.isArray(p.colors) && p.colors.length > 0) return p.colors;

  return ["#1A1A1A", "#05668D", "#BFD200", "#F5F5F5", "#8B4513"];
}

export function adaptProduct(p: ApiProduct): Product {
  const isSale = p.discountPercentage >= 15;
  return {
    id: String(p.id),
    name: p.title,
    category: formatCategory(p.category),
    price: isSale
      ? Math.round(p.price * (1 - p.discountPercentage / 100))
      : p.price,
    originalPrice: isSale ? p.price : undefined,
    image: p.thumbnail,
    images: p.images.slice(0, 2),
    badge: assignBadge(p),
    rating: p.rating,
  };
}

export function adaptProductDetail(p: ApiProduct): ProductDetail {
  return {
    ...adaptProduct(p),
    description: p.description,
    images: p.images.slice(0, 4),
    rating: p.rating,
    reviewCount: p.reviews.length,
    colors: deriveColors(p),
    sizes: deriveSizes(p),
    fabric: "80% Cotton, 20% Polyester",
    care: ["Machine wash cold", "Do not tumble dry", "Iron on low heat"],
    reviews: p.reviews.map((r) => ({
      name: r.reviewerName,
      rating: r.rating,
      comment: r.comment,
    })),
  };
}
