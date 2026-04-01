"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";

interface Segment {
  text: string;
  bold?: boolean;
}

export interface Review {
  id: number;
  brand: string;
  rating: number;
  totalReviews: string;
  segments: Segment[];
  reviewer: { name: string; title: string; avatar: string };
}

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={review.id}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.35, ease: "easeOut" as const }}
        className="rounded-2xl bg-white px-10 py-10 shadow-sm sm:px-16 sm:py-14"
      >
        <div className="mb-8 flex items-center gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={
                i < Math.floor(review.rating)
                  ? "h-5 w-5 fill-amber-400 text-amber-400"
                  : "h-5 w-5 text-amber-400/30"
              }
            />
          ))}
          <span className="ml-1 text-base font-semibold text-foreground">
            {review.rating}/5
          </span>
          <span className="text-base text-foreground/40">
            from {review.totalReviews} reviews
          </span>
        </div>

        <p className="mb-5 text-sm font-bold uppercase tracking-widest text-foreground/30">
          {review.brand}
        </p>

        <p className="mb-10 text-center text-lg leading-relaxed text-foreground/70 sm:text-xl">
          {review.segments.map((s, i) =>
            s.bold ? (
              <strong key={i} className="font-bold text-foreground">{s.text}</strong>
            ) : (
              <span key={i}>{s.text}</span>
            ),
          )}
        </p>

        <div className="flex items-center justify-center gap-4">
          <div className="relative h-14 w-14 overflow-hidden rounded-full">
            <Image
              src={review.reviewer.avatar}
              alt={review.reviewer.name}
              fill
              className="object-cover"
              sizes="56px"
            />
          </div>
          <div>
            <p className="text-base font-semibold text-foreground">{review.reviewer.name}</p>
            <p className="text-sm text-foreground/45">{review.reviewer.title}</p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
