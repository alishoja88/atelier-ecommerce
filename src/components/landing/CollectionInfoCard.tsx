import Link from "next/link";
import { DollarSign } from "lucide-react";
import { ROUTES } from "@/constants";

interface Props {
  badge: string;
  category: string;
  headline: string;
  description: string;
  priceFrom: number;
  priceTo: number;
}

export default function CollectionInfoCard({
  badge, category, headline, description, priceFrom, priceTo,
}: Props) {
  return (
    <div className="flex h-full flex-col justify-center rounded-2xl bg-[#F2F2F2] p-8 lg:p-10">
      <div className="mb-5 flex items-center gap-2">
        <span className="rounded-full bg-foreground px-3 py-1 text-xs font-semibold text-white">
          {badge}
        </span>
        <span className="rounded-full border border-foreground/15 px-3 py-1 text-xs font-medium text-foreground/70">
          {category}
        </span>
      </div>

      <h3 className="mb-3 text-3xl font-bold leading-tight text-foreground lg:text-4xl">
        {headline}
      </h3>

      <p className="mb-8 text-sm leading-relaxed text-foreground/55">
        {description}
      </p>

      <div className="flex items-center justify-between rounded-xl bg-white p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground/8">
            <DollarSign className="h-4 w-4 text-foreground/60" />
          </div>
          <div>
            <p className="text-[10px] text-foreground/40">Pricing start from:</p>
            <p className="text-sm font-semibold text-foreground">
              ${priceFrom}.00
              <span className="ml-3 text-foreground/40">${priceTo}.00</span>
            </p>
          </div>
        </div>
        <Link
          href={ROUTES.SHOP}
          className="rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-foreground/80"
        >
          All collections
        </Link>
      </div>
    </div>
  );
}
