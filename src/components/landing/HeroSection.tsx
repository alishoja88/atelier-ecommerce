"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";
import HeroThumbnailStrip, { THUMBNAIL_URLS } from "./HeroThumbnailStrip";

const HERO_BASE = "https://images.unsplash.com/photo-1544441893-675973e31985?w=120";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: "easeOut" as const },
});

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(4);

  const bgSrc = THUMBNAIL_URLS[activeIndex].replace("w=120", "w=1600");

  return (
    <section className="relative h-svh w-full overflow-hidden">
      <Image
        key={bgSrc}
        src={bgSrc}
        alt="Fashion hero"
        fill
        priority
        className="object-cover object-[center_20%]"
        sizes="100vw"
      />

      <div className="absolute inset-0 z-1 bg-linear-to-b from-black/15 via-black/5 to-black/35" />

      <div className="absolute inset-0 z-5 flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          {...fade(0)}
          className="flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-4 py-1.5 backdrop-blur-sm"
        >
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="text-xs tracking-wider text-white">
            Plus · Unique Brand Pieces
          </span>
        </motion.div>

        <motion.h1
          {...fade(0.2)}
          className={cn(
            "mt-4 mb-4 font-bold leading-tight text-white",
            "text-3xl sm:text-5xl md:text-7xl",
          )}
        >
          Premium wear
          <br />
          for modern living
        </motion.h1>

        <motion.p
          {...fade(0.4)}
          className="mx-auto mb-8 max-w-lg text-base text-white/80 md:text-lg"
        >
          Discover our new range of soft clothes made for your daily look with
          the finest fabrics.
        </motion.p>

        <motion.div {...fade(0.6)} className="flex w-full flex-col items-center gap-3 px-6 sm:w-auto sm:flex-row sm:px-0">
          <Link
            href={ROUTES.SHOP}
            className="w-full rounded-full bg-white px-8 py-3 text-center font-medium text-foreground transition-colors hover:bg-white/90 sm:w-auto"
          >
            See all collections
          </Link>
          <Link
            href={ROUTES.CONTACT}
            className="w-full rounded-full border border-white/30 bg-white/20 px-8 py-3 text-center font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/30 sm:w-auto"
          >
            Contact us
          </Link>
        </motion.div>
      </div>

      <HeroThumbnailStrip activeIndex={activeIndex} onChange={setActiveIndex} />
    </section>
  );
}
