"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ApiCategory } from "@/types/api";

export const SUPER_CATEGORIES = [
  { id: "all", label: "All Products", slugs: [] as string[] },
  {
    id: "women",
    label: "Women's Wear",
    // "tops" is the real DummyJSON slug (no "womens-tops" exists); shown as "Womens Tops" via override
    slugs: ["womens-dresses", "tops", "womens-bags", "womens-shoes", "womens-jewellery", "womens-watches"],
  },
  {
    id: "men",
    label: "Men's Wear",
    slugs: ["mens-shirts", "mens-shoes", "mens-watches"],
  },
  {
    id: "beauty",
    label: "Beauty & Care",
    slugs: ["beauty", "fragrances", "skin-care", "sunglasses"],
  },
  {
    id: "electronics",
    label: "Electronics",
    slugs: ["smartphones", "laptops", "tablets", "mobile-accessories"],
  },
  {
    id: "home",
    label: "Home & Living",
    slugs: ["furniture", "home-decoration", "kitchen-accessories", "groceries"],
  },
] as const;


export type SuperCatId = (typeof SUPER_CATEGORIES)[number]["id"];

/** Override display names for slugs that are generic but used in a specific group context */
const NAME_OVERRIDES: Record<string, Record<string, string>> = {
  women: { tops: "Womens Tops" },
};

const SORT_OPTIONS = [
  { label: "Featured", sortBy: "", order: "" },
  { label: "Price: Low → High", sortBy: "price", order: "asc" },
  { label: "Price: High → Low", sortBy: "price", order: "desc" },
  { label: "Top Rated", sortBy: "rating", order: "desc" },
] as const;

interface Props {
  categories?: ApiCategory[];
  activeSuperCat: SuperCatId;
  activeSubCat?: string;
  onSuperCatChange: (id: SuperCatId) => void;
  onSubCatChange: (slug: string | undefined) => void;
  onSort?: (params: { sortBy?: string; order?: "asc" | "desc" }) => void;
}

export default function FilterChipsBar({
  categories = [],
  activeSuperCat,
  activeSubCat,
  onSuperCatChange,
  onSubCatChange,
  onSort,
}: Props) {
  const superGroup = SUPER_CATEGORIES.find((s) => s.id === activeSuperCat);
  const subSlugs = superGroup?.id !== "all" ? superGroup?.slugs ?? [] : [];

  const overrides = NAME_OVERRIDES[activeSuperCat] ?? {};
  const subCategories = subSlugs.map((slug) => {
    const found = categories.find((c) => c.slug === slug);
    const name = overrides[slug] ?? found?.name ?? formatSlug(slug);
    return { slug, name, url: found?.url ?? "" };
  });

  const handleSort = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const opt = SORT_OPTIONS[e.target.selectedIndex];
    onSort?.({
      sortBy: opt.sortBy || undefined,
      order: (opt.order as "asc" | "desc") || undefined,
    });
  };

  return (
    <div className="sticky top-[72px] z-30 bg-background/95 py-4 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ── Super-category card ── */}
        <div className="flex items-center justify-between gap-4 rounded-2xl bg-white px-3 py-3 shadow-sm sm:px-5 sm:py-3.5">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            {SUPER_CATEGORIES.map((sc) => (
              <SuperPill
                key={sc.id}
                label={sc.label}
                active={activeSuperCat === sc.id}
                onClick={() => onSuperCatChange(sc.id as SuperCatId)}
              />
            ))}
          </div>

          {/* Sort */}
          <div className="relative hidden shrink-0 sm:block">
            <select
              onChange={handleSort}
              className="appearance-none rounded-full border border-foreground/12 bg-foreground/4 py-2 pl-4 pr-8 text-xs font-medium text-foreground/55 focus:outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.label}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-foreground/35" />
          </div>
        </div>

        {/* ── Sub-category card (slides in below) ── */}
        <AnimatePresence>
          {activeSuperCat !== "all" && subCategories.length > 0 && (
            <motion.div
              key={activeSuperCat}
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: "auto", marginTop: 8 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto rounded-2xl bg-white/70 px-3 py-3 shadow-sm backdrop-blur-sm sm:px-5">
                <SubPill
                  label={`All ${superGroup?.label}`}
                  active={!activeSubCat}
                  onClick={() => onSubCatChange(undefined)}
                />
                {subCategories.map((cat) => (
                  <SubPill
                    key={cat.slug}
                    label={cat.name}
                    active={activeSubCat === cat.slug}
                    onClick={() =>
                      onSubCatChange(activeSubCat === cat.slug ? undefined : cat.slug)
                    }
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

/* ── Super pill — large, bold ── */
function SuperPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:px-6 sm:py-2.5 sm:text-sm",
        active
          ? "bg-foreground text-white shadow-sm"
          : "border border-foreground/15 bg-white text-foreground/55 hover:border-foreground/30 hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}

/* ── Sub pill — same shape, smaller, softer ── */
function SubPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative shrink-0 rounded-full px-5 py-2 text-xs font-medium transition-all duration-200",
        active
          ? "bg-foreground/85 text-white shadow-sm"
          : "border border-foreground/12 bg-white/70 text-foreground/50 hover:border-foreground/25 hover:text-foreground/80",
      )}
    >
      {label}
    </button>
  );
}

function formatSlug(slug: string) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
