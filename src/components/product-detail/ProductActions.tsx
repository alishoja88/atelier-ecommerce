"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { cn } from "@/lib/utils";

const TRUST = [
  { icon: Truck, label: "Free Shipping" },
  { icon: RotateCcw, label: "Easy Returns" },
  { icon: ShieldCheck, label: "Secure Payment" },
] as const;

interface ProductActionsProps {
  product: { id: string; name: string; price: number; image: string };
  quantity: number;
}

export default function ProductActions({ product, quantity }: ProductActionsProps) {
  const [added, setAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const addItem = useCartStore((s) => s.addItem);
  const toggle = useWishlistStore((s) => s.toggle);
  const wishlisted = useWishlistStore((s) => s.ids.has(product.id));

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const handleAdd = useCallback(() => {
    for (let i = 0; i < quantity; i++) addItem(product);
    setAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAdded(false), 1500);
  }, [quantity, addItem, product]);

  return (
    <>
      <div className="flex flex-col gap-3 pt-2">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleAdd}
          className="w-full rounded-lg bg-accent py-3.5 text-sm font-bold uppercase text-foreground transition-colors"
        >
          {added ? "Added!" : "Add to Cart"}
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => toggle(product.id)}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-foreground/20 py-3.5 text-sm font-medium uppercase transition-colors"
        >
          <Heart size={16} className={cn(wishlisted && "fill-red-500 text-red-500")} />
          Add to Wishlist
        </motion.button>
      </div>

      <div className="flex items-center justify-between border-t border-foreground/10 pt-5">
        {TRUST.map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-1.5">
            <Icon size={18} className="text-foreground/40" />
            <span className="text-xs text-foreground/50">{label}</span>
          </div>
        ))}
      </div>
    </>
  );
}
