"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SizeSelectorProps {
  sizes: string[];
  selected: string;
  onChange: (size: string) => void;
}

export default function SizeSelector({
  sizes,
  selected,
  onChange,
}: SizeSelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">
          Size: <span className="font-bold">{selected || "—"}</span>
        </p>
        <button className="text-sm font-medium text-secondary hover:underline">
          Size Guide
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onChange(size)}
            className={cn(
              "relative rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
              selected === size
                ? "border-primary bg-primary text-white"
                : "border-foreground/20 hover:border-primary",
            )}
          >
            {selected === size && (
              <motion.span
                layoutId="size-active"
                className="absolute inset-0 rounded-lg bg-primary"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{size}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
