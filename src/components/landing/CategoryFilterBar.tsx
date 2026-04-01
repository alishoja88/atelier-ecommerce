"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "all", label: "All Products" },
  { id: "mens-shirts", label: "Men's Wear" },
  { id: "womens-dresses", label: "Women's Wear" },
  { id: "tops", label: "Tops" },
  { id: "smartphones", label: "Electronics" },
];

interface Props {
  onCategoryChange: (cat: string) => void;
}

export default function CategoryFilterBar({ onCategoryChange }: Props) {
  const [active, setActive] = useState("all");

  const handleSelect = (id: string) => {
    setActive(id);
    onCategoryChange(id === "all" ? "" : id);
  };

  return (
    <div className="border-b border-foreground/10 bg-white px-4 py-4 sm:px-8">
      <div className="flex flex-wrap items-center gap-3">
        {CATEGORIES.map((cat) => {
          const isActive = active === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelect(cat.id)}
              className={cn(
                "relative cursor-pointer rounded-full px-6 py-3 text-sm font-medium transition-colors",
                isActive
                  ? "text-white"
                  : "border border-foreground/20 bg-white text-foreground/70 hover:border-foreground/40",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 rounded-full bg-foreground"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
