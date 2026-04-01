"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/utils/format";
import { cn } from "@/lib/utils";
import type { CartItem } from "@/store/cartStore";

const COLOR_NAMES: Record<string, string> = {
  "#1A1A1A": "Black",
  "#05668D": "Blue",
  "#BFD200": "Lime",
  "#F5F5F5": "White",
  "#8B4513": "Brown",
};

function colorLabel(color?: string) {
  if (!color) return "As shown";
  return COLOR_NAMES[color.toUpperCase()] ?? color;
}

export default function CartItemCard({ item }: { item: CartItem }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const lineTotal = item.price * item.quantity;

  return (
    <article className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-md sm:flex-row sm:items-stretch sm:gap-6 sm:p-6">
      <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-xl bg-foreground/5 sm:h-[100px] sm:w-[100px]">
        <Image src={item.image} alt={item.name} fill className="object-cover" sizes="100px" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <h3 className="font-bold uppercase leading-snug tracking-tight text-foreground">{item.name}</h3>
            <p className="text-xs text-foreground/50">
              Size: <span className="text-foreground/65">{item.size ?? "One size"}</span>
            </p>
            <p className="text-xs text-foreground/50">
              Color: <span className="text-foreground/65">{colorLabel(item.color)}</span>
            </p>
            <p className="pt-1 text-lg font-bold tabular-nums text-foreground">{formatPrice(lineTotal)}</p>
          </div>
          <button
            type="button"
            onClick={() => removeItem(item.id, item.size, item.color)}
            className="shrink-0 rounded-full p-2 text-red-500 transition-colors hover:bg-red-50"
            aria-label="Remove item"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div className="flex justify-end">
            <div className="inline-flex items-center gap-0 rounded-full border border-foreground/10 bg-foreground/3 p-0.5">
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity - 1, item.size, item.color)}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-white sm:h-8 sm:w-8",
                item.quantity <= 1 && "opacity-40",
              )}
              aria-label="Decrease quantity"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-8 text-center text-sm font-semibold tabular-nums">{item.quantity}</span>
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity + 1, item.size, item.color)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-white sm:h-8 sm:w-8"
              aria-label="Increase quantity"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
