"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { useWishlistStore } from "@/store/wishlistStore";
import { useProducts } from "@/lib/queries";
import { ROUTES } from "@/constants";
import WishlistItemCard from "@/components/wishlist/WishlistItemCard";

function Skeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="animate-pulse rounded-2xl bg-white">
          <div className="aspect-4/5 rounded-t-2xl bg-foreground/8" />
          <div className="space-y-2 p-4">
            <div className="h-3 w-1/3 rounded bg-foreground/10" />
            <div className="h-4 w-2/3 rounded bg-foreground/10" />
            <div className="h-3 w-1/4 rounded bg-foreground/8" />
            <div className="h-10 w-full rounded-full bg-foreground/8" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function WishlistPage() {
  const ids = useWishlistStore((s) => s.ids);
  const { data, isLoading } = useProducts({ limit: 200 });
  const allProducts = data?.products ?? [];

  const wishlisted = allProducts.filter((p) => ids.has(p.id));

  return (
    <div className="min-h-full bg-background">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        <nav className="text-xs text-foreground/45">
          <Link href={ROUTES.HOME} className="hover:text-foreground/70">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-foreground/55">Wishlist</span>
        </nav>

        <div className="mt-4 flex flex-col gap-2 sm:mt-6 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Your Wishlist
          </h1>
          {wishlisted.length > 0 && (
            <p className="mb-1 text-sm text-foreground/45">
              {wishlisted.length} {wishlisted.length === 1 ? "item" : "items"}
            </p>
          )}
        </div>

        {isLoading ? (
          <div className="mt-10">
            <Skeleton />
          </div>
        ) : wishlisted.length === 0 ? (
          <div className="mt-8 flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-sm sm:mt-12 sm:p-14">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-foreground/5">
              <Heart className="h-7 w-7 text-foreground/30" />
            </span>
            <p className="mt-5 text-lg font-semibold text-foreground">Your wishlist is empty</p>
            <p className="mt-1.5 max-w-xs text-sm text-foreground/50">
              Browse our collection and save the pieces you love by tapping the heart icon.
            </p>
            <Link
              href={ROUTES.SHOP}
              className="mt-6 rounded-full bg-foreground px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Explore Shop
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {wishlisted.map((product) => (
                <WishlistItemCard key={product.id} product={product} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
