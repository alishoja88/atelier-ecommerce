"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Crown } from "lucide-react";
import { ROUTES } from "@/constants";

const BEST_SELLERS = [
  {
    id: "bs1",
    name: "Heavyweight Oversized Hoodie",
    price: 85,
    originalPrice: 110,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80",
  },
  {
    id: "bs2",
    name: "Patterned Knit Sweater",
    price: 45,
    originalPrice: 90,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
  },
  {
    id: "bs3",
    name: "Quilted Bomber Jacket",
    price: 145,
    originalPrice: 180,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
  },
  {
    id: "bs4",
    name: "Wide-Leg Linen Trousers",
    price: 65,
    originalPrice: 85,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
  },
  {
    id: "bs5",
    name: "Relaxed Oxford Shirt",
    price: 55,
    originalPrice: 75,
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80",
  },
  {
    id: "bs6",
    name: "Merino Turtleneck",
    price: 95,
    originalPrice: 120,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
  },
];

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

function BestSellerCard({ item }: { item: typeof BEST_SELLERS[number] }) {
  return (
    <motion.div variants={cardVariants} className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-2xl bg-[#F0F0F0]">
        <div className="relative aspect-4/5 overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>

        <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1.5">
          <Crown className="h-3 w-3 text-white" />
          <span className="text-xs font-medium text-white">Best seller</span>
        </div>

        <Link
          href={ROUTES.SHOP}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100"
          aria-label={`View ${item.name}`}
        >
          <ArrowUpRight className="h-4 w-4 text-foreground" />
        </Link>
      </div>

      <Link href={ROUTES.SHOP} className="mt-3 block px-1">
        <p className="truncate text-sm font-semibold text-foreground">{item.name}</p>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-sm font-bold text-red-500">${item.price}.00</span>
          <span className="text-xs text-foreground/40 line-through">${item.originalPrice}.00</span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function BestSellersSection() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section className="px-4 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1">
              <Crown className="h-3 w-3 text-white" />
              <span className="text-xs font-medium text-white">Best sellers</span>
            </div>
            <h2 className="mt-3 text-4xl font-bold leading-tight text-foreground">
              Our signature
              <br />
              best selling pieces
            </h2>
          </div>
          <Link
            href={ROUTES.SHOP}
            className="shrink-0 self-end rounded-full bg-foreground px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-foreground/80"
          >
            See all collections
          </Link>
        </div>

        <motion.div
          ref={ref}
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {BEST_SELLERS.map((item) => (
            <BestSellerCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
