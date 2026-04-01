import { Droplets, Wind, Thermometer } from "lucide-react";
import Stars from "./Stars";
import type { Review } from "@/types/product";

const CARE_ICONS = [Droplets, Wind, Thermometer];

export function DescriptionPanel({ description }: { description: string }) {
  return (
    <div className="max-w-2xl space-y-4 text-sm leading-relaxed text-foreground/70">
      <p>{description}</p>
      <p>
        Perfect for elevating your professional wardrobe or creating sophisticated
        evening looks. Pair with trousers for the office or style over a silk dress
        for a polished evening aesthetic.
      </p>
    </div>
  );
}

export function DetailsPanel({ fabric, care }: { fabric: string; care: string[] }) {
  return (
    <div className="max-w-md space-y-4">
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider">Composition</h4>
        <p className="mt-1 text-sm text-foreground/60">{fabric}</p>
      </div>
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider">Care Instructions</h4>
        <ul className="mt-2 space-y-2">
          {care.map((item, i) => {
            const Icon = CARE_ICONS[i % CARE_ICONS.length];
            return (
              <li key={item} className="flex items-center gap-2 text-sm text-foreground/60">
                <Icon size={14} className="text-foreground/40" /> {item}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function ReviewsPanel({ reviews }: { reviews: Review[] }) {
  if (!reviews?.length) {
    return <p className="text-sm text-foreground/50">No reviews yet.</p>;
  }

  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

  return (
    <div className="max-w-2xl space-y-6">
      {/* Summary */}
      <div className="flex items-center gap-4 rounded-xl bg-foreground/4 px-5 py-4">
        <span className="text-4xl font-bold">{avg.toFixed(1)}</span>
        <div>
          <Stars rating={avg} size={16} />
          <p className="mt-1 text-xs text-foreground/50">
            Based on {reviews.length} review{reviews.length > 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Individual reviews */}
      {reviews.map((r, i) => (
        <div key={i} className="flex flex-col gap-2 border-b border-foreground/8 pb-5 last:border-0">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">{r.name}</span>
            <Stars rating={r.rating} size={13} />
          </div>
          <p className="text-sm leading-relaxed text-foreground/65">{r.comment}</p>
        </div>
      ))}
    </div>
  );
}
