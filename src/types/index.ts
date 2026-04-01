export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: Category;
  images: string[];
}

export interface Category {
  id: number;
  name: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  role: "customer" | "admin";
  avatar: string;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface PaginationParams {
  offset?: number;
  limit?: number;
}

export interface ProductFilters extends PaginationParams {
  title?: string;
  price_min?: number;
  price_max?: number;
  categoryId?: number;
}

export interface ApiError {
  statusCode: number;
  message: string | string[];
  error: string;
}
