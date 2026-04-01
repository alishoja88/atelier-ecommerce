"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CircleCheck, Shirt, UserRound, Users } from "lucide-react";

const AVATARS = [
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80",
  "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=120&q=80",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=120&q=80",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=120&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80",
];

const LOGOS = ["logopium", "logo ipsum", "logopium", "logo-ipsum", "logopism", "LOCO"];

const STATS = [
  {
    title: "10M+",
    subtitle: "Pieces worn daily",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&q=80",
    icon: Shirt,
  },
  {
    title: "98%",
    subtitle: "Customer satisfaction",
    image: "https://images.unsplash.com/photo-1541216970279-affbfdd55aa8?w=700&q=80",
    icon: UserRound,
  },
  {
    title: "300+",
    subtitle: "Essential styles",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&q=80",
    icon: CircleCheck,
  },
  {
    title: "500K+",
    subtitle: "Community worldwide",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=700&q=80",
    icon: Users,
  },
] as const;

export default function AboutHighlightsSection() {
  return (
    <section className="bg-background py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-foreground/10 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center">
              {AVATARS.map((src) => (
                <span
                  key={src}
                  className="-ml-2 first:ml-0 inline-flex h-8 w-8 overflow-hidden rounded-full border-2 border-background"
                >
                  <Image src={src} alt="" width={32} height={32} className="h-8 w-8 object-cover" />
                </span>
              ))}
              <div className="ml-3 text-sm text-foreground/80">
                <span className="font-semibold text-foreground">4.9/5 rating</span>
                <p className="text-xs text-foreground/60">Trusted by 1k+ businesses</p>
              </div>
            </div>
          </div>

          <div className="relative w-full overflow-hidden sm:ml-8 sm:flex-1">
            <motion.div
              className="flex w-max items-center gap-10 pr-10 text-sm font-semibold text-foreground/60"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 16, ease: "linear", repeat: Infinity }}
            >
              {[...LOGOS, ...LOGOS].map((logo, index) => (
                <span key={`${logo}-${index}`} className="inline-flex shrink-0 items-center gap-2 tracking-wide">
                  <span
                    className={
                      index % 3 === 0
                        ? "inline-flex h-4 w-4 items-center justify-center rounded-full border border-current/60"
                        : index % 3 === 1
                          ? "inline-flex h-4 w-4 items-center justify-center rounded-sm border border-current/60"
                          : "inline-flex h-4 w-4 items-center justify-center rotate-45 rounded-[3px] border border-current/60"
                    }
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  </span>
                  <span>{logo}</span>
                </span>
              ))}
            </motion.div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-linear-to-r from-background to-transparent sm:w-16" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-background to-transparent sm:w-16" />
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-4xl text-center sm:mt-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-white px-3.5 py-1.5 text-xs font-medium text-foreground/80">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-[10px] text-white">
              i
            </span>
            About Atelier
          </div>

          <h2 className="mt-6 text-2xl font-bold leading-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
            More than fashion, Atelier is a commitment to intentional design.
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-foreground/65 sm:text-lg">
            Our curated collections focus on sleek silhouettes, empowering your unique and personal journey
            with modern ease.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
          {STATS.map(({ title, subtitle, image, icon: Icon }) => (
            <article key={title} className="group relative overflow-hidden rounded-2xl">
              <Image src={image} alt={subtitle} width={560} height={720} className="h-[180px] w-full object-cover sm:h-[220px]" />
              <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                  <Icon className="h-4 w-4" />
                </span>
                <p className="text-2xl font-bold tracking-tight sm:text-4xl">{title}</p>
                <p className="mt-1 text-sm text-white/85">{subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
