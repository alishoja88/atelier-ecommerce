"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ROUTES } from "@/constants";

const images = [
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
  "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400",
  "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400",
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400",
] as const;

const CONTAINER_WIDTH = 1400;

const imageConfigs = [
  { width: 220, height: 300, rotate: -18, left: 0, zIndex: 1 },
  { width: 200, height: 275, rotate: -11, left: 185, zIndex: 2 },
  { width: 175, height: 245, rotate: -5, left: 355, zIndex: 3 },
  { width: 155, height: 215, rotate: 0, left: 505, zIndex: 4 },
  { width: 175, height: 245, rotate: 5, left: 635, zIndex: 3 },
  { width: 200, height: 275, rotate: 11, left: 790, zIndex: 2 },
  { width: 220, height: 300, rotate: 18, left: 970, zIndex: 1 },
] as const;

export default function CommunitySection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="w-full overflow-hidden bg-[#F5F5F3] py-12 md:py-20">
      <div className="mb-8 px-4 text-center md:mb-12">
        <h2 className="text-2xl font-bold leading-tight text-foreground sm:text-3xl md:text-4xl">
          See our community
          <br />
          in modern silhouettes
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-foreground/50 md:text-base">
          Connect with us on social media for a daily dose of fresh style, featuring exclusive looks from
          our community.
        </p>
        <div className="mt-5 flex flex-col items-center gap-3 px-4 sm:flex-row sm:justify-center sm:px-0 md:mt-6">
          <Link
            href={ROUTES.SHOP}
            className="w-full rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-white sm:w-auto"
          >
            See collections
          </Link>
          <Link
            href={ROUTES.CONTACT}
            className="w-full rounded-full border border-foreground/20 bg-transparent px-6 py-2.5 text-sm font-medium text-foreground transition hover:bg-foreground/5 sm:w-auto"
          >
            Contact us
          </Link>
        </div>
      </div>

      {/* Mobile: horizontal scroll, no rotation */}
      <div className="mt-8 flex gap-3 overflow-x-auto px-4 no-scrollbar md:hidden">
        {images.slice(0, 5).map((src, i) => (
          <motion.div
            key={`mobile-${i}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="relative h-64 w-48 shrink-0 overflow-hidden rounded-2xl shadow-lg"
          >
            <Image src={src} alt={`look ${i}`} fill className="object-cover" sizes="192px" />
          </motion.div>
        ))}
      </div>

      {/* Desktop: fan gallery */}
      <div
        ref={ref}
        className="hidden md:block"
        style={{
          width: "100%",
          overflow: "hidden",
          height: 380,
          position: "relative",
          marginTop: 48,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            width: CONTAINER_WIDTH,
            height: "100%",
            transform: `translateX(-${CONTAINER_WIDTH / 2}px)`,
          }}
        >
          {imageConfigs.map((config, i) => (
            <motion.div
              key={`img-${i}`}
              style={{
                position: "absolute",
                left: config.left,
                top: "50%",
                width: config.width,
                height: config.height,
                marginTop: -(config.height / 2),
                zIndex: config.zIndex,
                borderRadius: 16,
                overflow: "hidden",
                boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
                rotate: config.rotate,
              }}
              initial={{ opacity: 0, y: 80 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <Image src={images[i]} alt={`look ${i}`} fill style={{ objectFit: "cover" }} sizes="200px" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
