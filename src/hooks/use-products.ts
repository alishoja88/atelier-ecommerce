import { useQuery } from "@tanstack/react-query";
import { productService } from "@/services/products/product.service";
import { QUERY_KEYS } from "@/constants";
import type { ProductFilters } from "@/types";

export function useProducts(filters?: ProductFilters) {
  return useQuery({
    queryKey: QUERY_KEYS.PRODUCTS.LIST(filters),
    queryFn: () => productService.getAll(filters),
  });
}

export function useProduct(id: number | string) {
  return useQuery({
    queryKey: QUERY_KEYS.PRODUCTS.DETAIL(id),
    queryFn: () => productService.getById(id),
    enabled: !!id,
  });
}
