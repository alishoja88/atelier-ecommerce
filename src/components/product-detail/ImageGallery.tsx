"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, TrendingUp, Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Badge } from "@/types/product";

const BADGE_STYLE: Record<NonNullable<Badge>, { label: string; icon: React.ReactNode }> = {
  New:      { label: "New",      icon: <Sparkles className="h-3 w-3" /> },
  Sale:     { label: "Sale",     icon: <TrendingUp className="h-3 w-3" /> },
  Trending: { label: "Trending", icon: <Crown className="h-3 w-3" /> },
};

interface Props {
  images: string[];
  badge?: Badge | null;
}

export default function ImageGallery({ images, badge }: Props) {
  const [active, setActive] = useState(0);
  const badgeInfo = badge ? BADGE_STYLE[badge] : null;

  return (
    <div className="rounded-2xl bg-[#F2F2F2] p-4">
      {/* Main image */}
      <div className="relative aspect-square overflow-hidden rounded-xl sm:aspect-3/4">
        {badgeInfo && (
          <span className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-foreground shadow-sm">
            {badgeInfo.icon}
            {badgeInfo.label}
          </span>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0"
          >
            <Image
              src={images[active]}
              alt={`Product view ${active + 1}`}
              fill
              priority={active === 0}
              className="object-contain p-4"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              className={cn(
                "relative aspect-square w-16 shrink-0 overflow-hidden rounded-lg transition-all duration-200",
                i === active
                  ? "ring-2 ring-foreground ring-offset-2 ring-offset-[#F2F2F2]"
                  : "opacity-50 hover:opacity-80",
              )}
            >
              <Image
                src={src}
                alt={`Thumbnail ${i + 1}`}
                fill
                className="object-contain p-1"
                sizes="64px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
