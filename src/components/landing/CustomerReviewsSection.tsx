"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import ReviewCard, { type Review } from "./ReviewCard";
import { cn } from "@/lib/utils";

const REVIEWS: Review[] = [
  {
    id: 0,
    brand: "ATELIER",
    rating: 4.9,
    totalReviews: "1k+",
    segments: [
      { text: "The premium quality of the men's collection is truly unmatched lately. " },
      { text: "The fabrics feel incredibly premium and soft.", bold: true },
      { text: " This specific tailored fit is perfect for my busy office. " },
      { text: "A very sharp look.", bold: true },
      { text: " I love it every day." },
    ],
    reviewer: {
      name: "James Carter",
      title: "Creative Director",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
    },
  },
  {
    id: 1,
    brand: "VOGUE EDIT",
    rating: 5.0,
    totalReviews: "800+",
    segments: [
      { text: "Absolutely obsessed with the women's line. " },
      { text: "Every piece fits like it was made for me.", bold: true },
      { text: " The attention to detail is remarkable — from stitching to fabric weight. " },
      { text: "This is luxury without the inflated price tag.", bold: true },
    ],
    reviewer: {
      name: "Sofia Reyes",
      title: "Fashion Stylist",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
    },
  },
  {
    id: 2,
    brand: "NORDSTYLE",
    rating: 4.8,
    totalReviews: "2k+",
    segments: [
      { text: "I've ordered three times now and each order exceeds the last. " },
      { text: "The knitwear collection is exceptional.", bold: true },
      { text: " Warm, structured, and incredibly stylish. " },
      { text: "My go-to brand for winter layering.", bold: true },
    ],
    reviewer: {
      name: "Marcus Lin",
      title: "Architect",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
    },
  },
  {
    id: 3,
    brand: "MINIMAL CO",
    rating: 4.9,
    totalReviews: "600+",
    segments: [
      { text: "The minimalist aesthetic is exactly what I was looking for. " },
      { text: "Clean lines, earthy tones, zero fuss.", bold: true },
      { text: " I've simplified my wardrobe entirely around ATELIER pieces. " },
      { text: "Truly a wardrobe investment.", bold: true },
    ],
    reviewer: {
      name: "Amara Osei",
      title: "Interior Designer",
      avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&q=80",
    },
  },
  {
    id: 4,
    brand: "TREND LAB",
    rating: 4.7,
    totalReviews: "1.5k+",
    segments: [
      { text: "Received so many compliments wearing the bomber jacket. " },
      { text: "People keep asking where I got it.", bold: true },
      { text: " The quality holds up wash after wash — no pilling, no shrinking. " },
      { text: "Exceptional craftsmanship.", bold: true },
    ],
    reviewer: {
      name: "Nora Eriksen",
      title: "Brand Consultant",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&q=80",
    },
  },
];

export default function CustomerReviewsSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-background px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-1.5">
            <MessageCircle className="h-3.5 w-3.5 text-white" />
            <span className="text-xs font-medium text-white">Customer reviews</span>
          </div>
          <h2 className="mb-4 text-5xl font-bold text-foreground sm:text-6xl">
            The voice of quality
          </h2>
          <p className="max-w-md text-base leading-relaxed text-foreground/50">
            Experience the difference through the words of customers who value
            premium fabrics and timeless design.
          </p>
        </div>

        <ReviewCard review={REVIEWS[active]} />

        <div className="mt-4 grid grid-cols-5 gap-3">
          {REVIEWS.map((r, i) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "rounded-xl px-3 py-5 text-xs font-bold tracking-widest transition-all duration-200",
                active === i
                  ? "bg-foreground text-white"
                  : "bg-foreground/6 text-foreground/50 hover:bg-foreground/10",
              )}
            >
              {r.brand}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
