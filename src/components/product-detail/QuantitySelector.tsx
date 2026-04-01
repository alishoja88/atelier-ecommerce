"use client";

import { Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface QuantitySelectorProps {
  value: number;
  onChange: (n: number) => void;
}

export default function QuantitySelector({
  value,
  onChange,
}: QuantitySelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-medium">Quantity</p>
      <div className="inline-flex w-fit items-center rounded-lg border border-foreground/20">
        <button
          onClick={() => onChange(Math.max(1, value - 1))}
          disabled={value <= 1}
          className={cn(
            "flex h-10 w-10 items-center justify-center transition-opacity",
            value <= 1 && "opacity-30",
          )}
          aria-label="Decrease quantity"
        >
          <Minus size={16} />
        </button>

        <div className="flex h-10 w-10 items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={value}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.15 }}
              className="text-sm font-bold"
            >
              {value}
            </motion.span>
          </AnimatePresence>
        </div>

        <button
          onClick={() => onChange(Math.min(10, value + 1))}
          disabled={value >= 10}
          className={cn(
            "flex h-10 w-10 items-center justify-center transition-opacity",
            value >= 10 && "opacity-30",
          )}
          aria-label="Increase quantity"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
