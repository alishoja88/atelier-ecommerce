"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Package, Wind, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { cn } from "@/lib/utils";
import type { ProductDetail } from "@/types/product";
import Stars from "./Stars";
import ColorSelector from "./ColorSelector";
import SizeSelector from "./SizeSelector";
import QuantitySelector from "./QuantitySelector";

interface SpecRow { icon: React.ReactNode; label: string; value: string }

export default function ProductInfo({ product }: { product: ProductDetail }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const addItem = useCartStore((s) => s.addItem);
  const toggle = useWishlistStore((s) => s.toggle);
  const wishlisted = useWishlistStore((s) => s.ids.has(product.id));

  const handleOrder = useCallback(() => {
    const payload = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize || product.sizes[0],
      color: selectedColor || product.colors[0],
    };

    for (let i = 0; i < quantity; i++) addItem(payload);
    setAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAdded(false), 1500);
  }, [quantity, addItem, product, selectedSize, selectedColor]);

  const specs: SpecRow[] = [
    { icon: <Package className="h-4 w-4" />, label: "Material", value: product.fabric },
    { icon: <Wind className="h-4 w-4" />,    label: "Care",     value: product.care[0] ?? "Handle with care" },
    { icon: <ShieldCheck className="h-4 w-4" />, label: "Warranty", value: "Two year protection warranty" },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* Breadcrumb pills */}
      <div className="flex items-center gap-2 text-xs text-foreground/50">
        <Link href="/shop" className="rounded-md bg-foreground/8 px-2.5 py-1 font-medium hover:bg-foreground/12 transition-colors">
          Shop
        </Link>
        <span>•</span>
        <span className="font-medium text-foreground/70">{product.category}</span>
      </div>

      {/* Name */}
      <h1 className="text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
        {product.name}
      </h1>

      {/* Rating */}
      <div className="flex items-center gap-2">
        <Stars rating={product.rating} size={14} />
        <span className="text-xs text-foreground/50">({product.reviewCount} reviews)</span>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className={cn("text-2xl font-bold", product.originalPrice ? "text-red-500" : "")}>
          USD ${product.price.toFixed(2)}
        </span>
        {product.originalPrice && (
          <span className="text-base text-foreground/35 line-through">
            USD ${product.originalPrice.toFixed(2)}
          </span>
        )}
      </div>

      {/* Description */}
      <p className="line-clamp-3 text-sm leading-relaxed text-foreground/55">
        {product.description}
      </p>

      {/* Size + Qty */}
      <ColorSelector colors={product.colors} selected={selectedColor} onChange={setSelectedColor} />
      <SizeSelector sizes={product.sizes} selected={selectedSize} onChange={setSelectedSize} />
      <QuantitySelector value={quantity} onChange={setQuantity} />

      {/* CTA buttons */}
      <div className="flex flex-col gap-2.5 pt-1">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleOrder}
          className="w-full rounded-full bg-black py-4 text-sm font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-85 sm:py-3.5"
        >
          {added ? "Added to Cart!" : "Add to Cart"}
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => toggle(product.id)}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-foreground/20 py-4 text-sm font-medium transition-colors hover:border-foreground/40 sm:py-3.5"
        >
          <Heart size={15} className={cn(wishlisted && "fill-red-500 text-red-500")} />
          Add to Wishlist
        </motion.button>
      </div>

      {/* Specs table */}
      <div className="mt-1 divide-y divide-foreground/8 rounded-xl border border-foreground/8 overflow-hidden">
        {specs.map(({ icon, label, value }) => (
          <div key={label} className="flex items-center gap-4 px-4 py-3">
            <span className="shrink-0 text-foreground/40">{icon}</span>
            <span className="w-20 shrink-0 text-xs font-semibold text-foreground/60">{label}</span>
            <span className="text-xs text-foreground/80">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
