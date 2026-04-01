"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useProducts } from "@/lib/queries";
import { ROUTES } from "@/constants";
import ShowcaseCard from "./ShowcaseCard";

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-4/5 rounded-2xl bg-foreground/8" />
      <div className="mt-3 space-y-2 px-1">
        <div className="h-4 w-2/3 rounded bg-foreground/8" />
        <div className="h-3 w-1/3 rounded bg-foreground/8" />
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  const { data, isLoading, isError } = useProducts({ limit: 9, skip: 0 });
  const products = (data?.products ?? []).slice(0, 9);

  if (isError) {
    return (
      <section className="px-8 py-16 text-center text-sm text-foreground/40">
        Could not load products.
      </section>
    );
  }

  return (
    <section className="px-4 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1">
              <Sparkles className="h-3 w-3 text-white" />
              <span className="text-xs font-medium text-white">New Arrivals</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-foreground sm:text-3xl md:text-4xl">
              Fresh fits in
              <br />
              our latest drop
            </h2>
          </div>
          <Link
            href={ROUTES.SHOP}
            className="w-full shrink-0 rounded-full bg-foreground px-6 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-foreground/80 sm:w-auto"
          >
            See all collections
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:gap-6 lg:grid-cols-3">
            {Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 gap-3 sm:gap-5 md:gap-6 lg:grid-cols-3"
          >
            {products.map((p) => (
              <ShowcaseCard key={p.id} product={p} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
