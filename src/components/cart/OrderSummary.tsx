"use client";

import { useState } from "react";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { formatPrice } from "@/utils/format";

interface OrderSummaryProps {
  subtotal: number;
  discountRate: number;
  deliveryFee: number;
}

export default function OrderSummary({ subtotal, discountRate, deliveryFee }: OrderSummaryProps) {
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const discount = subtotal * discountRate;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  return (
    <aside className="h-fit rounded-2xl bg-white p-6 shadow-md lg:sticky lg:top-24">
      <h2 className="text-lg font-bold text-foreground">Order Summary</h2>
      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-foreground/60">Subtotal</dt>
          <dd className="font-medium tabular-nums text-foreground">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-foreground/60">Discount ({Math.round(discountRate * 100)}%)</dt>
          <dd className="font-medium tabular-nums text-red-500">−{formatPrice(discount)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-foreground/60">Delivery Fee</dt>
          <dd className="font-medium tabular-nums text-foreground">{formatPrice(deliveryFee)}</dd>
        </div>
      </dl>
      <div className="my-6 border-t border-foreground/10" />
      <div className="flex justify-between gap-4">
        <span className="text-base font-semibold text-foreground">Total</span>
        <span className="text-2xl font-bold tabular-nums text-foreground">{formatPrice(total)}</span>
      </div>

      <div className="relative mt-8">
        <input
          type="text"
          value={promo}
          onChange={(e) => setPromo(e.target.value)}
          placeholder="Add promo code"
          className="w-full rounded-xl border border-foreground/15 bg-white py-3 pl-4 pr-28 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none"
        />
        <button
          type="button"
          onClick={() => promo.trim() && setPromoApplied(true)}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-foreground px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
        >
          Apply
        </button>
      </div>
      {promoApplied && <p className="mt-2 text-xs font-medium text-primary">Promo applied</p>}

      <Link
        href={ROUTES.CHECKOUT}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-6 py-4 text-center text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-opacity hover:opacity-95"
      >
        Proceed to checkout →
      </Link>
    </aside>
  );
}
