import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import type { Product } from "@/types/product";

vi.mock("framer-motion", () => ({
  motion: {
    article: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
      <article {...filterDomProps(props)}>{children}</article>
    ),
    button: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
      <button {...filterDomProps(props)}>{children}</button>
    ),
    span: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
      <span {...filterDomProps(props)}>{children}</span>
    ),
  },
  AnimatePresence: ({ children }: React.PropsWithChildren) => <>{children}</>,
}));

function filterDomProps(props: Record<string, unknown>) {
  const skip = new Set([
    "whileHover", "whileTap", "transition", "initial", "animate",
    "exit", "variants", "layoutId", "whileInView", "viewport",
  ]);
  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(props)) {
    if (!skip.has(k)) clean[k] = v;
  }
  return clean;
}

vi.mock("next/image", () => ({
  __esModule: true,
  default: ({ src, alt, ...rest }: Record<string, unknown>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src as string} alt={alt as string} data-testid="product-image" {...filterDomProps(rest as Record<string, unknown>)} />
  ),
}));

vi.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href, ...rest }: React.PropsWithChildren<{ href: string }>) => (
    <a href={href} {...rest}>{children}</a>
  ),
}));

vi.mock("@/hooks/useFlyToCart", () => ({
  useFlyToCart: () => ({
    fly: (_el: HTMLElement, _img: string, cb: () => void) => cb(),
    flying: false,
  }),
}));

vi.mock("./QuickViewModal", () => ({
  __esModule: true,
  default: () => null,
}));

const mockAddItem = vi.fn();
const mockToggle = vi.fn();
let mockWishlistedIds = new Set<string>();

vi.mock("@/store/cartStore", () => ({
  useCartStore: (selector: (s: Record<string, unknown>) => unknown) =>
    selector({ addItem: mockAddItem, items: [], totalCount: 0 }),
}));

vi.mock("@/store/wishlistStore", () => ({
  useWishlistStore: (selector: (s: Record<string, unknown>) => unknown) =>
    selector({ toggle: mockToggle, ids: mockWishlistedIds }),
}));

import ProductCard from "@/components/shop/ProductCard";

const PRODUCT: Product = {
  id: "1",
  name: "Classic Linen Shirt",
  category: "Mens Shirts",
  price: 49.99,
  image: "/shirt.jpg",
  badge: null,
  rating: 4.3,
};

const SALE_PRODUCT: Product = {
  ...PRODUCT,
  id: "2",
  badge: "Sale",
  price: 39,
  originalPrice: 52,
};

describe("ProductCard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockWishlistedIds = new Set<string>();
  });

  it("renders product name and price", () => {
    render(<ProductCard product={PRODUCT} />);
    expect(screen.getByText("Classic Linen Shirt")).toBeInTheDocument();
    expect(screen.getByText("$49.99")).toBeInTheDocument();
  });

  it("renders badge when product has badge", () => {
    render(<ProductCard product={{ ...PRODUCT, badge: "New" }} />);
    expect(screen.getByText("New")).toBeInTheDocument();
  });

  it("does not render badge when badge is null", () => {
    render(<ProductCard product={PRODUCT} />);
    expect(screen.queryByText("Sale")).not.toBeInTheDocument();
    expect(screen.queryByText("New")).not.toBeInTheDocument();
    expect(screen.queryByText("Trending")).not.toBeInTheDocument();
  });

  it("renders sale price and original price for sale items", () => {
    render(<ProductCard product={SALE_PRODUCT} />);
    expect(screen.getByText("$39.00")).toBeInTheDocument();
    expect(screen.getByText("$52.00")).toBeInTheDocument();
  });

  it("calls addItem when Add to Cart is clicked", () => {
    render(<ProductCard product={PRODUCT} />);
    fireEvent.click(screen.getByText("Add to Cart"));
    expect(mockAddItem).toHaveBeenCalledWith(PRODUCT);
  });

  it("calls toggle when wishlist heart is clicked", () => {
    render(<ProductCard product={PRODUCT} />);
    fireEvent.click(screen.getByLabelText("Add to wishlist"));
    expect(mockToggle).toHaveBeenCalledWith("1");
  });

  it("shows Add to wishlist label when product is not wishlisted", () => {
    render(<ProductCard product={PRODUCT} />);
    expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
  });

  it("shows Remove from wishlist label when product is wishlisted", () => {
    mockWishlistedIds = new Set(["1"]);
    render(<ProductCard product={PRODUCT} />);
    expect(screen.getByLabelText("Remove from wishlist")).toBeInTheDocument();
  });
});
