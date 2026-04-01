"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { ROUTES } from "@/constants";

const VIDEO_SRC = "https://framerusercontent.com/assets/tZkQWQqHkaDjOS2aRu06UvSAiY.mp4";
const POSTER = "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80";

export default function BrandVideoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [playing, setPlaying] = useState(true);

  const togglePlay = async () => {
    const v = videoRef.current;
    if (!v) return;
    try {
      if (v.paused) {
        await v.play();
        setPlaying(true);
      } else {
        v.pause();
        setPlaying(false);
      }
    } catch {
      // ignore AbortError from rapid toggle
    }
  };

  return (
    <section ref={sectionRef} className="relative h-[60vh] min-h-[400px] w-full overflow-hidden sm:h-[70vh] sm:min-h-[480px]">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        poster={POSTER}
        className="absolute inset-0 h-full w-full object-cover object-center"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/45" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
          className="mb-5 flex items-center gap-2"
        >
          <span className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold tracking-widest text-white backdrop-blur-sm">
            ATELIER
          </span>
          <span className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold tracking-widest text-white backdrop-blur-sm">
            Since 2014
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.22, ease: "easeOut" as const }}
          className="mb-5 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
        >
          Defining modern style
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.34, ease: "easeOut" as const }}
          className="mb-8 max-w-md text-sm leading-relaxed text-white/75 md:text-base"
        >
          A decade ago, we set out to redefine the modern silhouette.
          Today, we merge urban utility with high-end aesthetics in a
          resilient, beautiful collection.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.46, ease: "easeOut" as const }}
          className="flex w-full flex-col items-center gap-3 px-6 sm:w-auto sm:flex-row sm:px-0"
        >
          <Link href={ROUTES.ABOUT} className="w-full rounded-full border border-white bg-white px-7 py-2.5 text-center text-sm font-medium text-foreground transition-colors hover:bg-white/90 sm:w-auto">
            More about us
          </Link>
          <Link href={ROUTES.CONTACT} className="w-full rounded-full border border-white/50 px-7 py-2.5 text-center text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10 sm:w-auto">
            Contact us
          </Link>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" as const }}
        onClick={togglePlay}
        className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg transition-transform hover:scale-110 sm:bottom-8 sm:left-8 sm:h-14 sm:w-14"
        aria-label={playing ? "Pause video" : "Play video"}
      >
        {playing ? (
          <Pause className="h-5 w-5 text-foreground" fill="currentColor" />
        ) : (
          <Play className="h-5 w-5 translate-x-0.5 text-foreground" fill="currentColor" />
        )}
      </motion.button>
    </section>
  );
}
