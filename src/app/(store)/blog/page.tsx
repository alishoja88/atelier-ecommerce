"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All Blogs", "Style Guide", "Fashion Tips", "Brand Stories"] as const;
type Category = (typeof CATEGORIES)[number];

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: Category;
  image: string;
  readTime: string;
  date: string;
  featured?: boolean;
}

const POSTS: BlogPost[] = [
  {
    id: "1",
    title: "How to master the art of minimal street style",
    excerpt:
      "Build a timeless, comfortable wardrobe with high-quality fabrics, muted tones, and effortless oversized fits.",
    category: "Style Guide",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
    readTime: "8 min read",
    date: "Jan 29, 2026",
    featured: true,
  },
  {
    id: "2",
    title: "Elevate everyday outfits using modern minimalist styling",
    excerpt:
      "Small changes in silhouette, layering, and accessory choice can turn basics into standout looks.",
    category: "Fashion Tips",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
    readTime: "8 min read",
    date: "Dec 30, 2025",
  },
  {
    id: "3",
    title: "Build a capsule wardrobe that works year round",
    excerpt:
      "Curate 30 versatile pieces that mix and match across every season without sacrificing style.",
    category: "Style Guide",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
    readTime: "5 min read",
    date: "Nov 22, 2025",
  },
  {
    id: "4",
    title: "Refine casual streetwear with thoughtful styling choices",
    excerpt:
      "Discover how intentional color blocking and proportion play can elevate your everyday street look.",
    category: "Fashion Tips",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    readTime: "6 min read",
    date: "Oct 15, 2025",
  },
  {
    id: "5",
    title: "Style outfits confidently using seasonal color palettes",
    excerpt:
      "Learn how to pair warm and cool tones with your wardrobe staples for every season.",
    category: "Style Guide",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80",
    readTime: "7 min read",
    date: "Sep 8, 2025",
  },
  {
    id: "6",
    title: "The story behind Atelier's sustainable fashion journey",
    excerpt:
      "From sourcing organic fabrics to zero-waste packaging — how we're redefining responsible fashion.",
    category: "Brand Stories",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
    readTime: "10 min read",
    date: "Aug 12, 2025",
  },
  {
    id: "7",
    title: "Behind the scenes of our latest collection drop",
    excerpt:
      "A look into the design process, material selection, and creative vision behind our newest pieces.",
    category: "Brand Stories",
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&q=80",
    readTime: "6 min read",
    date: "Jul 5, 2025",
  },
  {
    id: "8",
    title: "Five essential layering techniques for transitional weather",
    excerpt:
      "Master the art of layering with lightweight knits, structured blazers, and versatile outerwear.",
    category: "Fashion Tips",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80",
    readTime: "4 min read",
    date: "Jun 18, 2025",
  },
];

export default function BlogPage() {
  const [active, setActive] = useState<Category>("All Blogs");

  const filtered =
    active === "All Blogs"
      ? POSTS
      : POSTS.filter((p) => p.category === active);

  const featured = filtered.find((p) => p.featured) ?? filtered[0];
  const rest = filtered.filter((p) => p.id !== featured?.id);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="-mt-[72px]">
        <BlogHero />
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        {/* Category pills */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "relative shrink-0 rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200",
                active === cat
                  ? "bg-foreground text-white shadow-sm"
                  : "border border-foreground/15 bg-white text-foreground/55 hover:border-foreground/30 hover:text-foreground",
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured post */}
        {featured && (
          <motion.article
            key={featured.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-8 overflow-hidden rounded-2xl bg-white shadow-sm sm:mt-10"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative aspect-4/3 overflow-hidden lg:aspect-auto lg:min-h-[380px]">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <span className="inline-flex w-fit items-center rounded-full border border-foreground/15 px-3 py-1 text-xs font-medium text-foreground">
                  {featured.category}
                </span>
                <h2 className="mt-4 text-2xl font-bold leading-tight text-foreground sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-foreground/55 sm:text-base">
                  {featured.excerpt}
                </p>
                <div className="mt-5 flex items-center gap-3 text-xs text-foreground/45">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {featured.readTime}
                  </span>
                  <span className="text-foreground/20">|</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {featured.date}
                  </span>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Post grid */}
        {rest.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5"
          >
            {rest.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </motion.div>
        )}

        {filtered.length === 0 && (
          <div className="mt-16 text-center">
            <p className="text-foreground/50">No posts in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function BlogHero() {
  return (
    <section className="relative h-[500px] w-full overflow-hidden sm:h-[560px] md:h-[600px]">
      <Image
        src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600&q=80"
        alt="Blog hero"
        fill
        priority
        className="object-cover object-center grayscale"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        <div className="max-w-3xl pt-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-4 py-1.5 text-xs text-white backdrop-blur-sm">
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-foreground">
              Blog
            </span>
            <span className="text-white/90">Read our stories</span>
          </div>

          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
            The craft behind
            <br />
            every single stitch
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/75 sm:mt-5 sm:text-base">
            Discover the detailed process of creating premium garments from our
            sustainable materials.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
            <Link
              href={ROUTES.SHOP}
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-white/90"
            >
              Browse collections
            </Link>
            <Link
              href={ROUTES.ABOUT}
              className="rounded-full border border-white/40 bg-white/15 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
            >
              About us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="grid sm:grid-cols-[0.9fr_1fr]">
        <div className="relative aspect-4/3 overflow-hidden sm:aspect-auto sm:min-h-[200px]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, 25vw"
          />
        </div>
        <div className="flex flex-col justify-center p-5 sm:p-6">
          <span className="inline-flex w-fit items-center rounded-full border border-foreground/12 px-2.5 py-0.5 text-[11px] font-medium text-foreground/70">
            {post.category}
          </span>
          <h3 className="mt-2.5 text-base font-bold leading-snug text-foreground sm:text-lg">
            {post.title}
          </h3>
          <div className="mt-3 flex items-center gap-3 text-[11px] text-foreground/40 sm:text-xs">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {post.readTime}
            </span>
            <span className="text-foreground/15">|</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {post.date}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
