import { apiClient } from "@/services/api/client";
import type { Category, Product, PaginationParams } from "@/types";

export const categoryService = {
  getAll: async (): Promise<Category[]> => {
    const { data } = await apiClient.get<Category[]>("/categories");
    return data;
  },

  getById: async (id: number | string): Promise<Category> => {
    const { data } = await apiClient.get<Category>(`/categories/${id}`);
    return data;
  },

  getProducts: async (
    id: number | string,
    params?: PaginationParams
  ): Promise<Product[]> => {
    const { data } = await apiClient.get<Product[]>(
      `/categories/${id}/products`,
      { params }
    );
    return data;
  },

  create: async (category: Omit<Category, "id">): Promise<Category> => {
    const { data } = await apiClient.post<Category>("/categories", category);
    return data;
  },

  update: async (
    id: number,
    category: Partial<Category>
  ): Promise<Category> => {
    const { data } = await apiClient.put<Category>(
      `/categories/${id}`,
      category
    );
    return data;
  },

  delete: async (id: number): Promise<boolean> => {
    const { data } = await apiClient.delete<boolean>(`/categories/${id}`);
    return data;
  },
};
