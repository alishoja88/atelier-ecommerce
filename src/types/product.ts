export type Badge = "New" | "Sale" | "Trending" | null;

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  badge: Badge;
  rating: number;
}

export interface Review {
  name: string;
  rating: number;
  comment: string;
}

export interface ProductDetail extends Product {
  description: string;
  images: string[];
  rating: number;
  reviewCount: number;
  colors: string[];
  sizes: string[];
  fabric: string;
  care: string[];
  reviews: Review[];
}
