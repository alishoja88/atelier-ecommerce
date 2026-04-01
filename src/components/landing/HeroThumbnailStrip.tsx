"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

export const THUMBNAIL_URLS = [
  "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=120",
  "https://images.unsplash.com/photo-1617922001439-4a2e6562f328?w=120",
  "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=120",
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=120",
  "https://images.unsplash.com/photo-1544441893-675973e31985?w=120",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=120",
  "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=120",
];

interface Props {
  activeIndex: number;
  onChange: (i: number) => void;
}

export default function HeroThumbnailStrip({ activeIndex, onChange }: Props) {
  return (
    <div className="absolute bottom-4 right-4 z-10 hidden items-end gap-2 sm:flex sm:bottom-6 sm:right-8">
      {THUMBNAIL_URLS.map((src, i) => {
        const isActive = i === activeIndex;
        return (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            onClick={() => onChange(i)}
            className="flex flex-col items-center"
          >
            <div
              className={cn(
                "relative overflow-hidden rounded-xl cursor-pointer transition-all duration-300",
                isActive
                  ? "w-24 h-24 opacity-100 ring-2 ring-white"
                  : "w-14 h-14 opacity-70 hover:opacity-100",
              )}
            >
              <Image
                src={src}
                alt={`Look ${i + 1}`}
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>
            {isActive && (
              <span className="mt-1 text-xs text-white text-center">Unique</span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
