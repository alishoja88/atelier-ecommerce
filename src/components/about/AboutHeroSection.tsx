import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants";

export default function AboutHeroSection() {
  return (
    <section className="relative h-[420px] w-full overflow-hidden sm:h-[500px] md:h-[570px] lg:h-[590px]">
      <Image
        src="https://framerusercontent.com/images/wX2ONi3VmPlzsnApW0bSgrCBFE8.png?width=1024&height=1024"
        alt="About hero"
        fill
        priority
        className="object-cover object-center grayscale"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        <div className="max-w-3xl pt-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-4 py-1.5 text-xs text-white backdrop-blur-sm">
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-foreground">
              About
            </span>
            <span className="text-white/90">Know about Atelier</span>
          </div>

          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Timeless design,
            <br />
            modern wearability
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:mt-5 sm:text-base md:text-lg">
            We create essential garments that stay relevant, functional, and refined across seasons.
            Every piece is designed for real life and crafted with premium materials.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={ROUTES.SHOP}
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-white/90"
            >
              Browse collections
            </Link>
            <Link
              href={ROUTES.HOME}
              className="rounded-full border border-white/40 bg-white/15 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
            >
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
