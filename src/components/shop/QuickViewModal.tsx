"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import Stars from "@/components/product-detail/Stars";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

const SIZES = ["XS", "S", "M", "L", "XL"];
const COLORS = ["#1A1A1A", "#05668D", "#BFD200", "#F5F5F5", "#8B4513"];

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const [size, setSize] = useState("");
  const [color, setColor] = useState(COLORS[0]);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = product ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [product]);

  return createPortal(
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative grid w-full max-w-2xl gap-6 overflow-hidden rounded-2xl bg-white p-6 shadow-2xl sm:grid-cols-2"
          >
            <button onClick={onClose} className="absolute right-4 top-4 z-10 text-foreground/40 hover:text-foreground">
              <X size={18} />
            </button>
            <div className="relative aspect-3/4 overflow-hidden rounded-xl bg-background">
              <Image src={product.image} alt={product.name} fill className="object-cover" sizes="320px" />
              {product.badge && (
                <span className={cn("absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-semibold uppercase text-white",
                  product.badge === "Sale" ? "bg-red-500" : product.badge === "Trending" ? "bg-accent text-foreground" : "bg-primary")}>
                  {product.badge}
                </span>
              )}
            </div>
            <ModalInfo product={product} size={size} setSize={setSize} color={color} setColor={setColor}
              onAdd={() => {
                addItem({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  size: size || SIZES[0],
                  color,
                });
                onClose();
              }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function ModalInfo({ product, size, setSize, color, setColor, onAdd }: {
  product: Product; size: string; setSize: (s: string) => void;
  color: string; setColor: (c: string) => void; onAdd: () => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-foreground/50">{product.category}</p>
      <h2 className="text-lg font-bold uppercase">{product.name}</h2>
      <div className="flex items-center gap-2">
        <Stars rating={product.rating} size={13} />
        <span className="text-xs text-foreground/50">({product.rating.toFixed(1)})</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className={cn("text-xl font-bold", product.originalPrice && "text-red-500")}>${product.price}</span>
        {product.originalPrice && <span className="text-sm text-foreground/40 line-through">${product.originalPrice}</span>}
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-foreground/60">Size</span>
        <div className="flex gap-1.5">
          {SIZES.map((s) => (
            <button key={s} onClick={() => setSize(s)} className={cn("rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
              size === s ? "border-primary bg-primary text-white" : "border-foreground/15 hover:border-primary")}>{s}</button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-foreground/60">Color</span>
        <div className="flex gap-2">
          {COLORS.map((c) => (
            <button key={c} onClick={() => setColor(c)} style={{ backgroundColor: c }}
              className={cn("h-6 w-6 rounded-full border border-foreground/10", color === c && "ring-2 ring-foreground ring-offset-2")} />
          ))}
        </div>
      </div>
      <button onClick={onAdd} className="mt-auto w-full rounded-lg bg-accent py-3 text-xs font-bold uppercase tracking-wider text-foreground">
        Add to Cart
      </button>
      <Link href={`/shop/${product.id}`} className="text-center text-xs font-medium text-primary hover:underline">
        View Full Details &rarr;
      </Link>
    </div>
  );
}
