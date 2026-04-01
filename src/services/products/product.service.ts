import { apiClient } from "@/services/api/client";
import type { Product, ProductFilters } from "@/types";

export const productService = {
  getAll: async (filters?: ProductFilters): Promise<Product[]> => {
    const { data } = await apiClient.get<Product[]>("/products", {
      params: filters,
    });
    return data;
  },

  getById: async (id: number | string): Promise<Product> => {
    const { data } = await apiClient.get<Product>(`/products/${id}`);
    return data;
  },

  create: async (product: Omit<Product, "id" | "category"> & { categoryId: number }): Promise<Product> => {
    const { data } = await apiClient.post<Product>("/products", product);
    return data;
  },

  update: async (id: number, product: Partial<Product>): Promise<Product> => {
    const { data } = await apiClient.put<Product>(`/products/${id}`, product);
    return data;
  },

  delete: async (id: number): Promise<boolean> => {
    const { data } = await apiClient.delete<boolean>(`/products/${id}`);
    return data;
  },
};
