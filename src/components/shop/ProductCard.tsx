"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, Sparkles, Crown, TrendingUp, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useFlyToCart } from "@/hooks/useFlyToCart";
import { cn } from "@/lib/utils";
import type { Product, Badge } from "@/types/product";
import QuickViewModal from "./QuickViewModal";

const BADGE_ICON: Record<NonNullable<Badge>, React.ReactNode> = {
  New: <Sparkles className="h-3 w-3" />,
  Sale: <TrendingUp className="h-3 w-3" />,
  Trending: <Crown className="h-3 w-3" />,
};

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const toggle = useWishlistStore((s) => s.toggle);
  const wishlisted = useWishlistStore((s) => s.ids.has(product.id));
  const btnRef = useRef<HTMLButtonElement>(null);
  const { fly, flying } = useFlyToCart();
  const [showQV, setShowQV] = useState(false);

  // all displayable images: main thumb + extras from API
  const allImages = [product.image, ...(product.images ?? [])].filter(
    (img, idx, arr) => img && arr.indexOf(img) === idx, // deduplicate
  );
  const [activeImg, setActiveImg] = useState(allImages[0]);

  const handleAddToCart = () => {
    if (flying) return;
    if (btnRef.current) fly(btnRef.current, product.image, () => addItem(product));
    else addItem(product);
  };

  return (
    <>
      <motion.article
        className="group relative overflow-hidden rounded-2xl bg-[#F2F2F2]"
        whileHover={{ y: -3 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {/* Image area */}
        <div className="relative aspect-4/5 overflow-hidden">
          <Link href={`/shop/${product.id}`} className="block h-full">
            <Image
              key={activeImg}
              src={activeImg}
              alt={product.name}
              fill
              className="object-contain p-6 transition-all duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </Link>

          {/* Badge */}
          {product.badge && (
            <span className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-foreground shadow-sm">
              {BADGE_ICON[product.badge]}
              {product.badge}
            </span>
          )}

          {/* Top-right actions */}
          <div className="absolute right-3 top-3 z-10 flex flex-col gap-1.5">
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(product.id); }}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200",
                wishlisted ? "opacity-100" : "opacity-100 sm:opacity-0 sm:group-hover:opacity-100",
              )}
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart className={cn("h-4 w-4", wishlisted ? "fill-red-500 text-red-500" : "text-foreground/70")} />
            </button>
            <Link
              href={`/shop/${product.id}`}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm opacity-100 sm:opacity-0 transition-opacity duration-200 sm:group-hover:opacity-100"
            >
              <ArrowUpRight className="h-4 w-4 text-foreground" />
            </Link>
          </div>

          {/* Add to cart — always visible on mobile, hover on desktop */}
          <div className="absolute inset-x-0 bottom-0 z-10 translate-y-0 transition-transform duration-250 sm:translate-y-full sm:group-hover:translate-y-0">
            <motion.button
              ref={btnRef}
              onClick={handleAddToCart}
              whileTap={{ scale: 0.97 }}
              className="flex w-full items-center justify-center gap-2 bg-foreground py-3 text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-85"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              {flying ? "Adding…" : "Add to Cart"}
            </motion.button>
          </div>
        </div>

        {/* Info area */}
        <div className="flex items-end justify-between px-4 pb-4 pt-3">
          <div className="min-w-0">
            <Link href={`/shop/${product.id}`}>
              <h3 className="truncate text-sm font-semibold text-foreground">
                {product.name}
              </h3>
            </Link>
            <div className="mt-1 flex items-center gap-2">
              <span className={cn("text-sm font-bold", product.badge === "Sale" ? "text-red-500" : "text-foreground")}>
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-foreground/40 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          {/* Image switcher thumbnails — only shown when multiple images exist */}
          {allImages.length > 1 && (
            <div className="ml-2 flex shrink-0 gap-1.5">
              {allImages.slice(0, 2).map((img, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setActiveImg(img);
                  }}
                  className={cn(
                    "relative h-7 w-7 shrink-0 overflow-hidden rounded-full border-2 transition-all duration-200",
                    activeImg === img
                      ? "border-foreground scale-110 shadow-sm"
                      : "border-white opacity-70 hover:opacity-100 hover:border-foreground/40",
                  )}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="28px" />
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.article>

      <QuickViewModal product={showQV ? product : null} onClose={() => setShowQV(false)} />
    </>
  );
}
