export const QUERY_KEYS = {
  PRODUCTS: {
    ALL: ["products"] as const,
    LIST: (filters?: object) =>
      ["products", "list", filters] as const,
    DETAIL: (id: number | string) => ["products", "detail", id] as const,
  },
  CATEGORIES: {
    ALL: ["categories"] as const,
    LIST: () => ["categories", "list"] as const,
    DETAIL: (id: number | string) => ["categories", "detail", id] as const,
    PRODUCTS: (id: number | string) => ["categories", id, "products"] as const,
  },
  AUTH: {
    PROFILE: ["auth", "profile"] as const,
  },
} as const;
