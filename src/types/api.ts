export interface ApiReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
}

export interface ApiProduct {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  category: string;
  thumbnail: string;
  images: string[];
  description: string;
  brand: string;
  reviews: ApiReview[];
  sizes?: string[];
  colors?: string[];
}

export interface ApiCategory {
  slug: string;
  name: string;
  url: string;
}

export interface ApiProductsResponse {
  products: ApiProduct[];
  total: number;
  skip: number;
  limit: number;
}
