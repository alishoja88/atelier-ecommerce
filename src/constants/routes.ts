export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  CONTACT: "/contact",
  SHOP: "/shop",
  CATEGORY: (slug: string) => `/category/${slug}`,
  PRODUCT: (id: number | string) => `/product/${id}`,
  CART: "/cart",
  WISHLIST: "/wishlist",
  BLOG: "/blog",
  CHECKOUT: "/checkout",
  LOGIN: "/login",

  ADMIN: "/admin",
  ADMIN_PRODUCTS: "/admin/products",
  ADMIN_CATEGORIES: "/admin/categories",
} as const;
