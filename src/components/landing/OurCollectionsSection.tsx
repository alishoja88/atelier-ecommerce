"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { ROUTES } from "@/constants";
import CollectionInfoCard from "./CollectionInfoCard";

const COLLECTIONS = [
  {
    id: "men",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80",
    badge: "New",
    category: "Men's wear",
    headline: "Premium modern\ncollection for men",
    description:
      "Upgrade your daily look with our crafted pieces made from the finest fabrics for lasting comfort and timeless style.",
    priceFrom: 45,
    priceTo: 180,
  },
  {
    id: "women",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
    badge: "New",
    category: "Women's wear",
    headline: "Modern daily\nwear for women",
    description:
      "Effortlessly elegant pieces designed for the modern woman — from dawn to dusk, look and feel your best.",
    priceFrom: 35,
    priceTo: 160,
  },
];

const fade = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.65, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

export default function OurCollectionsSection() {
  return (
    <section className="bg-background px-4 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1">
              <Layers className="h-3 w-3 text-white" />
              <span className="text-xs font-medium text-white">Our Collections</span>
            </div>
            <h2 className="text-4xl font-bold leading-tight text-foreground">
              Modern collections
              <br />
              defined by simplicity
            </h2>
          </div>
          <Link
            href={ROUTES.SHOP}
            className="shrink-0 self-end rounded-full bg-foreground px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-foreground/80"
          >
            Shop all items
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {COLLECTIONS.map((col, i) => (
            <motion.div
              key={col.id}
              custom={i * 2}
              variants={fade}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="contents"
            >
              {i === 0 ? (
                <>
                  <CollectionImage src={col.image} alt={col.category} />
                  <CollectionInfoCard {...col} />
                </>
              ) : (
                <>
                  <CollectionInfoCard {...col} />
                  <CollectionImage src={col.image} alt={col.category} />
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CollectionImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-4/5 overflow-hidden rounded-2xl">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover object-top transition-transform duration-700 hover:scale-105"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
}
