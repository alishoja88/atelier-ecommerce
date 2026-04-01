"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, Trash2, Star } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

export default function WishlistItemCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const toggle = useWishlistStore((s) => s.toggle);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-2xl bg-white shadow-sm"
    >
      <Link href={`/shop/${product.id}`} className="block">
        <div className="relative aspect-4/5 overflow-hidden bg-[#F2F2F2]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />

          {product.badge && (
            <span
              className={cn(
                "absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-[10px] font-semibold uppercase",
                product.badge === "Sale"
                  ? "bg-red-500 text-white"
                  : product.badge === "Trending"
                    ? "bg-accent text-foreground"
                    : "bg-primary text-white",
              )}
            >
              {product.badge}
            </span>
          )}
        </div>
      </Link>

      <div className="p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground/40">
          {product.category}
        </p>
        <Link href={`/shop/${product.id}`}>
          <h3 className="mt-1 truncate text-sm font-semibold text-foreground">
            {product.name}
          </h3>
        </Link>

        <div className="mt-1.5 flex items-center gap-1.5">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          <span className="text-xs text-foreground/50">{product.rating.toFixed(1)}</span>
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <span className={cn("text-base font-bold", product.originalPrice ? "text-red-500" : "text-foreground")}>
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-foreground/40 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <div className="mt-3 flex gap-2">
          <button
            onClick={() => addItem({ id: product.id, name: product.name, price: product.price, image: product.image })}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-foreground py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add to Cart
          </button>
          <button
            onClick={() => toggle(product.id)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-red-500 transition-colors hover:bg-red-50"
            aria-label="Remove from wishlist"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
