import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants";

export default function ShopHero() {
  return (
    <div className="relative h-[50vh] min-h-[340px] w-full overflow-hidden sm:h-[58vh] sm:min-h-[380px]">
      {/* B&W fashion image */}
      <Image
        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80"
        alt="Shop collection"
        fill
        priority
        className="object-cover object-[center_30%] grayscale"
        sizes="100vw"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/30 to-black/60" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
        <div className="flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">
            Shop
          </span>
          <span className="h-1 w-1 rounded-full bg-white/50" />
          <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">
            The new season
          </span>
        </div>

        <h1 className="mt-4 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
          Elevate your daily
          <br />
          wardrobe with ease
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm text-white/70 sm:text-base">
          Explore our handpicked modern silhouettes crafted from
          the world&apos;s most sustainable fabrics.
        </p>

        <div className="mt-6 flex w-full flex-col items-center gap-3 px-6 sm:w-auto sm:flex-row sm:px-0">
          <Link
            href={ROUTES.SHOP}
            className="w-full rounded-full bg-white px-6 py-2.5 text-center text-sm font-semibold text-foreground transition-opacity hover:opacity-90 sm:w-auto"
          >
            Explore stories
          </Link>
          <a
            href="#categories"
            className="w-full rounded-full border border-white/40 bg-white/10 px-6 py-2.5 text-center text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:w-auto"
          >
            About us
          </a>
        </div>
      </div>
    </div>
  );
}
