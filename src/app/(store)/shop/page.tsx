"use client";

import { useState } from "react";
import Link from "next/link";
import { useProducts, useCategories, useMultiCategoryProducts } from "@/lib/queries";
import FilterChipsBar, { SUPER_CATEGORIES, type SuperCatId } from "@/components/shop/FilterChipsBar";
import ProductGrid from "@/components/shop/ProductGrid";
import Pagination from "@/components/shop/Pagination";
import ShopHero from "@/components/shop/ShopHero";
import { RefreshCw, Search, X } from "lucide-react";

const LIMIT = 9;

function Skeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:gap-6 lg:grid-cols-3">
      {Array.from({ length: LIMIT }, (_, i) => (
        <div key={i} className="animate-pulse rounded-2xl bg-[#F2F2F2]">
          <div className="aspect-4/5 rounded-t-2xl bg-foreground/8" />
          <div className="space-y-2 px-4 pb-4 pt-3">
            <div className="h-4 w-2/3 rounded bg-foreground/10" />
            <div className="h-3 w-1/3 rounded bg-foreground/8" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ShopPage() {
  const [page, setPage] = useState(1);
  const [activeSuperCat, setActiveSuperCat] = useState<SuperCatId>("all");
  const [activeSubCat, setActiveSubCat] = useState<string | undefined>();
  const [sortBy, setSortBy] = useState<string | undefined>();
  const [order, setOrder] = useState<"asc" | "desc" | undefined>();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [q, setQ] = useState<string | undefined>();

  const { data: categories = [] } = useCategories();

  const superGroup = SUPER_CATEGORIES.find((s) => s.id === activeSuperCat);
  // "All [super-cat]" mode: super-cat selected, no specific sub-cat, no search query
  const isAllSuperMode = activeSuperCat !== "all" && !activeSubCat && !q;
  const multiSlugs = isAllSuperMode ? (superGroup?.slugs ?? []) : [];

  // When showing "All Women's Wear" etc. → parallel fetch across all sub-slugs
  const multiResult = useMultiCategoryProducts({
    slugs: multiSlugs,
    skip: (page - 1) * LIMIT,
    limit: LIMIT,
    sortBy,
    order,
    enabled: isAllSuperMode,
  });

  // Normal single-category or all-products fetch
  const singleResult = useProducts({
    skip: (page - 1) * LIMIT,
    limit: LIMIT,
    category: activeSubCat,
    q,
    sortBy,
    order,
    enabled: !isAllSuperMode,
  });

  const active = isAllSuperMode ? multiResult : singleResult;
  const { data, isLoading, isError } = active;
  const refetch = singleResult.refetch;

  const products = data?.products ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.ceil(total / LIMIT);

  const handleSuperCatChange = (id: SuperCatId) => {
    setActiveSuperCat(id);
    // auto-select first sub-slug → products immediately relevant; user can change or reset with "All"
    const group = SUPER_CATEGORIES.find((s) => s.id === id);
    const firstSlug = group && group.id !== "all" && group.slugs.length > 0
      ? group.slugs[0]
      : undefined;
    setActiveSubCat(firstSlug);
    setQ(undefined);
    setSearchInput("");
    setPage(1);
  };

  const handleSubCatChange = (slug: string | undefined) => {
    setActiveSubCat(slug);
    setQ(undefined);
    setSearchInput("");
    setPage(1);
  };

  const handleSearch = (val: string) => {
    setSearchInput(val);
    setQ(val || undefined);
    setActiveSubCat(undefined);
    setPage(1);
  };

  const activeSuperLabel = SUPER_CATEGORIES.find((s) => s.id === activeSuperCat)?.label ?? "All Products";

  return (
    <div className="min-h-screen">
      {/* Pull up to sit flush under fixed navbar (layout adds pt-[72px] for non-home pages) */}
      <div className="-mt-[72px]">
        <ShopHero />
      </div>

      {/* Gap between hero and filters */}
      <div id="categories" className="h-6" />

      <FilterChipsBar
        categories={categories}
        activeSuperCat={activeSuperCat}
        activeSubCat={activeSubCat}
        onSuperCatChange={handleSuperCatChange}
        onSubCatChange={handleSubCatChange}
        onSort={({ sortBy: s, order: o }) => { setSortBy(s); setOrder(o); setPage(1); }}
      />

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Page header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <nav className="flex items-center gap-1.5 text-xs text-foreground/40">
              <Link href="/" className="hover:text-foreground/70">Home</Link>
              <span>/</span>
              <Link href="/shop" className="hover:text-foreground/70">Shop</Link>
              {activeSuperCat !== "all" && (
                <>
                  <span>/</span>
                  <span className="text-foreground/60">{activeSuperLabel}</span>
                </>
              )}
            </nav>
            <h1 className="mt-2 text-2xl font-black uppercase tracking-tight text-foreground sm:text-3xl md:text-4xl">
              {activeSuperLabel}
            </h1>
          </div>
          <p className="text-sm text-foreground/40 sm:mb-1">
            {isLoading
              ? "Loading…"
              : `${total.toLocaleString()} ${total === 1 ? "product" : "products"}`}
          </p>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="mt-4">
            <div className="relative max-w-md">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search products…"
                autoFocus
                className="w-full rounded-full border border-foreground/15 bg-white py-2.5 pl-9 pr-9 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none"
              />
              {searchInput && (
                <button onClick={() => handleSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground">
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Products */}
        <div className="py-8">
          {isLoading && <Skeleton />}
          {isError && (
            <div className="flex flex-col items-center gap-4 py-20 text-center">
              <p className="text-sm text-foreground/50">Something went wrong loading products.</p>
              <button
                onClick={() => refetch()}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white"
              >
                <RefreshCw size={14} /> Retry
              </button>
            </div>
          )}
          {!isLoading && !isError && (
            <>
              <ProductGrid products={products} />
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
