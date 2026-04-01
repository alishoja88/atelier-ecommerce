"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function getPages(current: number, total: number) {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | "...")[] = [1];
  if (current > 3) pages.push("...");
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) pages.push(i);
  if (current < total - 2) pages.push("...");
  pages.push(total);
  return pages;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;
  const pages = getPages(currentPage, totalPages);

  return (
    <nav className="mt-14 flex items-center justify-center gap-2.5" aria-label="Pagination">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 bg-white text-foreground/65 transition-colors hover:border-foreground/30 hover:text-foreground",
          currentPage === 1 && "pointer-events-none opacity-35",
        )}
        aria-label="Previous page"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {pages.map((page, i) =>
        page === "..." ? (
          <span key={`dots-${i}`} className="px-1.5 text-base font-medium text-foreground/45">...</span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={cn(
              "relative flex h-11 min-w-11 items-center justify-center rounded-full border px-3 text-base font-semibold transition-colors",
              page === currentPage
                ? "border-foreground text-white"
                : "border-foreground/15 bg-white text-foreground/70 hover:border-foreground/30 hover:text-foreground",
            )}
          >
            {page === currentPage && (
              <motion.span
                layoutId="page-indicator"
                className="absolute inset-0 rounded-full bg-foreground"
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
              />
            )}
            <span className="relative z-10">{page}</span>
          </button>
        ),
      )}

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 bg-white text-foreground/65 transition-colors hover:border-foreground/30 hover:text-foreground",
          currentPage === totalPages && "pointer-events-none opacity-35",
        )}
        aria-label="Next page"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </nav>
  );
}
