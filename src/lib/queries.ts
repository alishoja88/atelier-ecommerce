import { useQuery, keepPreviousData } from "@tanstack/react-query";
import api from "@/lib/axios";
import { adaptProduct, adaptProductDetail } from "@/lib/adapters";
import type { ApiProduct, ApiCategory, ApiProductsResponse } from "@/types/api";

interface ProductParams {
  skip?: number;
  limit?: number;
  category?: string;
  q?: string;
  sortBy?: string;
  order?: "asc" | "desc";
}

export const queryKeys = {
  products: (params?: ProductParams) => ["products", params] as const,
  product: (id: string) => ["product", id] as const,
  categories: () => ["categories"] as const,
};

export function useProducts(params: ProductParams & { enabled?: boolean } = {}) {
  const { enabled = true, ...rest } = params;
  return useQuery({
    queryKey: queryKeys.products(rest),
    enabled,
    queryFn: async () => {
      let url = "/products";
      if (rest.q) url = "/products/search";
      else if (rest.category) url = `/products/category/${rest.category}`;

      const res = await api.get<ApiProductsResponse>(url, {
        params: {
          limit: rest.limit ?? 9,
          skip: rest.skip ?? 0,
          sortBy: rest.sortBy,
          order: rest.order,
          q: rest.q,
        },
      });
      return { products: res.data.products.map(adaptProduct), total: res.data.total };
    },
    staleTime: 1000 * 60 * 5,
    placeholderData: keepPreviousData,
  });
}

/** Fetches from multiple category slugs in parallel and merges results. */
export function useMultiCategoryProducts(params: {
  slugs: readonly string[];
  skip?: number;
  limit?: number;
  sortBy?: string;
  order?: "asc" | "desc";
  enabled?: boolean;
}) {
  const { slugs, skip = 0, limit = 9, sortBy, order, enabled = true } = params;
  return useQuery({
    queryKey: ["multi-products", [...slugs], skip, limit, sortBy, order],
    enabled: enabled && slugs.length > 0,
    queryFn: async () => {
      const results = await Promise.all(
        slugs.map((slug) =>
          api
            .get<ApiProductsResponse>(`/products/category/${slug}`, {
              params: { limit: 200, skip: 0 },
            })
            .then((r) => r.data),
        ),
      );
      let all = results.flatMap((r) => r.products).map(adaptProduct);

      if (sortBy === "price") {
        all.sort((a, b) => (order === "desc" ? b.price - a.price : a.price - b.price));
      } else if (sortBy === "rating") {
        all.sort((a, b) => (order === "desc" ? b.rating - a.rating : a.rating - b.rating));
      }

      return { products: all.slice(skip, skip + limit), total: all.length };
    },
    staleTime: 1000 * 60 * 5,
    placeholderData: keepPreviousData,
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: queryKeys.product(id),
    queryFn: () =>
      api.get<ApiProduct>(`/products/${id}`).then((r) => adaptProductDetail(r.data)),
    staleTime: 1000 * 60 * 5,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories(),
    queryFn: () =>
      api.get<ApiCategory[]>("/products/categories").then((r) => r.data),
    staleTime: 1000 * 60 * 60,
  });
}
