"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, Sparkles } from "lucide-react";
import { useWishlistStore } from "@/store/wishlistStore";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

const BADGE_LABEL: Record<string, string> = {
  New: "New",
  Sale: "Best seller",
  Trending: "Trending",
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function ShowcaseCard({ product }: { product: Product }) {
  const toggle = useWishlistStore((s) => s.toggle);
  const wishlisted = useWishlistStore((s) => s.ids.has(product.id));
  const allImages = product.images?.length ? product.images : [product.image];
  const [activeImg, setActiveImg] = useState(product.image);

  return (
    <motion.div variants={cardVariants} className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-2xl bg-[#F0F0F0]">
        <div className="relative aspect-4/5 overflow-hidden">
          <Image
            key={activeImg}
            src={activeImg}
            alt={product.name}
            fill
            className="object-contain object-center p-4 transition-all duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>

        <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5">
          <Sparkles className="h-3 w-3 text-foreground/60" />
          <span className="text-xs font-medium text-foreground">
            {product.badge ? (BADGE_LABEL[product.badge] ?? product.badge) : "New"}
          </span>
        </div>

        <div className="absolute right-4 top-4 flex flex-col gap-1.5">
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
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-label={`View ${product.name}`}
          >
            <ArrowUpRight className="h-4 w-4 text-foreground" />
          </Link>
        </div>
      </div>

      <div className="mt-3 flex items-end justify-between gap-2 px-1">
        <Link href={`/shop/${product.id}`} className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{product.name}</p>
          <div className="mt-1 flex items-baseline">
            <span className={cn("text-sm font-bold", product.originalPrice ? "text-red-500" : "text-foreground")}>
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="ml-2 text-xs text-foreground/40 line-through">${product.originalPrice}</span>
            )}
          </div>
        </Link>

        <div className="flex shrink-0 gap-1.5">
          {allImages.map((src, i) => (
            <button
              key={i}
              type="button"
              onMouseEnter={() => setActiveImg(src)}
              onMouseLeave={() => setActiveImg(product.image)}
              onClick={() => setActiveImg(src)}
              className={cn(
                "relative h-8 w-8 overflow-hidden rounded-full border-2 transition-all duration-200",
                activeImg === src
                  ? "border-foreground opacity-100"
                  : "border-foreground/20 opacity-60 hover:opacity-90",
              )}
              aria-label={`View image ${i + 1}`}
            >
              <Image src={src} alt="" fill className="object-cover" sizes="32px" />
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
