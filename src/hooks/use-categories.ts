import { useQuery } from "@tanstack/react-query";
import { categoryService } from "@/services/categories/category.service";
import { QUERY_KEYS } from "@/constants";

export function useCategories() {
  return useQuery({
    queryKey: QUERY_KEYS.CATEGORIES.LIST(),
    queryFn: () => categoryService.getAll(),
  });
}

export function useCategory(id: number | string) {
  return useQuery({
    queryKey: QUERY_KEYS.CATEGORIES.DETAIL(id),
    queryFn: () => categoryService.getById(id),
    enabled: !!id,
  });
}

export function useCategoryProducts(id: number | string) {
  return useQuery({
    queryKey: QUERY_KEYS.CATEGORIES.PRODUCTS(id),
    queryFn: () => categoryService.getProducts(id),
    enabled: !!id,
  });
}
