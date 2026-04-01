import Image from "next/image";
import Link from "next/link";
import { CircleDot } from "lucide-react";
import { ROUTES } from "@/constants";

const COMMUNITY_IMAGES = [
  "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=1000&q=80",
  "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=700&q=80",
  "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=700&q=80",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&q=80",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=700&q=80",
  "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=700&q=80",
  "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=1000&q=80",
];

export default function AboutCommunitySection() {
  return (
    <section className="bg-background pb-16 pt-6 sm:pb-20 lg:pb-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[36px] bg-[#efefef] px-4 py-12 text-center sm:px-8 lg:px-10 lg:py-14">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-foreground/80">
            <CircleDot className="h-3.5 w-3.5" />
            Stay connected
          </div>

          <h3 className="mx-auto mt-5 max-w-2xl text-2xl font-bold leading-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
            See our community
            <br />
            in modern silhouettes
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-foreground/60 sm:text-base">
            Connect with us on social media for a daily dose of fresh style, featuring exclusive looks
            from our community.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={ROUTES.SHOP}
              className="rounded-full bg-foreground px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              See collections
            </Link>
            <Link
              href="#"
              className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-white/80"
            >
              Contact us
            </Link>
          </div>

          <div className="no-scrollbar mt-8 flex items-center gap-2.5 overflow-x-auto px-2 sm:mt-10 sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible sm:px-0 lg:gap-4">
            {COMMUNITY_IMAGES.map((src, index) => (
              <article
                key={`${src}-${index}`}
                className="relative h-[80px] w-[80px] shrink-0 overflow-hidden rounded-xl sm:h-[104px] sm:w-[104px] lg:h-[122px] lg:w-[122px]"
              >
                <Image
                  src={src}
                  alt={`Community look ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 64px, (max-width: 1024px) 82px, 106px"
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
