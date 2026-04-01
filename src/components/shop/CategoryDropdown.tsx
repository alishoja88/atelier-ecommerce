"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { ApiCategory } from "@/types/api";
import { cn } from "@/lib/utils";

interface CategoryDropdownProps {
  categories: ApiCategory[];
  activeCategory?: string;
  onSelect: (slug: string) => void;
}

export default function CategoryDropdown({ categories, activeCategory, onSelect }: CategoryDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const hasActive = categories.some((c) => c.slug === activeCategory);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex shrink-0 items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
          hasActive
            ? "bg-primary text-white"
            : "border border-foreground/20 text-foreground/60 hover:border-foreground/40",
        )}
      >
        {hasActive ? categories.find((c) => c.slug === activeCategory)!.name : "More"}
        <ChevronDown size={12} className={cn("transition-transform", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-xl bg-white py-1 shadow-lg ring-1 ring-foreground/5"
          >
            {categories.map((c) => (
              <button
                key={c.slug}
                onClick={() => { onSelect(c.slug); setOpen(false); }}
                className={cn(
                  "block w-full px-4 py-2 text-left text-xs transition-colors hover:bg-primary/5",
                  activeCategory === c.slug && "font-semibold text-primary",
                )}
              >
                {c.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
