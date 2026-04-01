"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProductDetail } from "@/types/product";
import { cn } from "@/lib/utils";
import { DescriptionPanel, DetailsPanel, ReviewsPanel } from "./TabPanels";

const TABS = ["Description", "Details", "Reviews"] as const;
type Tab = (typeof TABS)[number];

export default function ProductTabs({ product }: { product: ProductDetail }) {
  const [active, setActive] = useState<Tab>("Description");

  return (
    <div>
      <div className="flex gap-6 border-b border-foreground/10 sm:gap-10">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={cn(
              "relative pb-3.5 text-sm font-medium transition-colors",
              active === tab ? "text-foreground" : "text-foreground/40 hover:text-foreground/70",
            )}
          >
            {tab === "Reviews" && product.reviews?.length
              ? `Reviews (${product.reviews.length})`
              : tab}
            {active === tab && (
              <motion.span
                layoutId="tab-underline"
                className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-foreground"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="py-8"
        >
          {active === "Description" && <DescriptionPanel description={product.description} />}
          {active === "Details" && <DetailsPanel fabric={product.fabric} care={product.care} />}
          {active === "Reviews" && <ReviewsPanel reviews={product.reviews} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
