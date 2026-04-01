"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { ApiCategory } from "@/types/api";
import { cn } from "@/lib/utils";

const SIZES = ["XS", "S", "M", "L", "XL"];
const COLORS = [
  { name: "Black", tw: "bg-gray-900" },
  { name: "White", tw: "bg-white ring-1 ring-gray-200" },
  { name: "Blue", tw: "bg-blue-500" },
  { name: "Gray", tw: "bg-gray-400" },
  { name: "Green", tw: "bg-green-500" },
  { name: "Beige", tw: "bg-amber-200" },
];

interface FilterSidebarProps {
  categories?: ApiCategory[];
  onCategoryChange?: (slug: string | undefined) => void;
  onSearch?: (q: string) => void;
}

export default function FilterSidebar({ categories = [], onCategoryChange, onSearch }: FilterSidebarProps) {
  const [open, setOpen] = useState(false);
  const [activeCat, setActiveCat] = useState<string | undefined>();
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

  const toggleArr = (arr: string[], v: string) =>
    arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];

  const handleCat = (slug: string) => {
    const next = activeCat === slug ? undefined : slug;
    setActiveCat(next);
    onCategoryChange?.(next);
  };

  const handleSearch = (val: string) => {
    setQuery(val);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => onSearch?.(val), 400);
  };

  const clearAll = () => {
    setActiveCat(undefined); setSizes([]); setColors([]); setQuery("");
    onCategoryChange?.(undefined); onSearch?.("");
  };

  const content = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black uppercase tracking-tight">Filters</h3>
        <button onClick={clearAll} className="text-xs font-medium text-secondary hover:underline">Clear all</button>
      </div>

      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full rounded-lg border border-foreground/15 bg-white py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none"
        />
      </div>

      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-tight text-foreground/60">Category</p>
        <div className="grid grid-cols-2 gap-2">
          {categories.map((c) => (
            <motion.button
              key={c.slug}
              onClick={() => handleCat(c.slug)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={cn(
                "relative flex flex-col items-center gap-1.5 rounded-lg border p-2.5 transition-colors",
                activeCat === c.slug
                  ? "border-primary ring-2 ring-primary"
                  : "border-foreground/10 hover:border-foreground/20",
              )}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                {c.name.charAt(0)}
              </div>
              <span className="text-[11px] font-medium leading-tight text-foreground/70">{c.name}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <fieldset>
        <legend className="mb-3 text-xs font-bold uppercase tracking-tight text-foreground/60">Size</legend>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button key={s} onClick={() => setSizes(toggleArr(sizes, s))} className={cn("rounded-md border px-3 py-1.5 text-xs font-medium transition-colors", sizes.includes(s) ? "border-primary bg-primary text-white" : "border-foreground/20 text-foreground/60 hover:border-foreground/40")}>
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xs font-bold uppercase tracking-tight text-foreground/60">Color</legend>
        <div className="flex flex-wrap gap-2.5">
          {COLORS.map((c) => (
            <button key={c.name} onClick={() => setColors(toggleArr(colors, c.name))} className={cn("h-7 w-7 rounded-full transition-transform", c.tw, colors.includes(c.name) ? "scale-110 ring-2 ring-primary ring-offset-2" : "")} aria-label={c.name} />
          ))}
        </div>
      </fieldset>
    </div>
  );

  return (
    <>
      <button onClick={() => setOpen(true)} className="mb-4 flex items-center gap-2 rounded-full border border-foreground/20 px-4 py-2 text-sm font-medium text-foreground lg:hidden">
        <SlidersHorizontal className="h-4 w-4" />Filters
      </button>

      <aside className="hidden w-60 shrink-0 lg:block">{content}</aside>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
            <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="absolute inset-y-0 left-0 w-[280px] overflow-y-auto bg-white p-6 shadow-xl">
              <button onClick={() => setOpen(false)} className="absolute right-4 top-4 text-foreground/40"><X className="h-5 w-5" /></button>
              {content}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
