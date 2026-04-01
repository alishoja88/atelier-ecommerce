"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useCartStore } from "@/store/cartStore";
import { ROUTES } from "@/constants";
import CartItemCard from "@/components/cart/CartItemCard";
import OrderSummary from "@/components/cart/OrderSummary";

const DISCOUNT_RATE = 0.2;
const DELIVERY_FEE = 15;

export default function CartPage() {
  const items = useCartStore((s) => s.items);

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items],
  );

  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        <nav className="text-xs text-foreground/45">
          <Link href={ROUTES.HOME} className="hover:text-foreground/70">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-foreground/55">Cart</span>
        </nav>

        <h1 className="mt-4 font-serif text-3xl font-bold uppercase tracking-tight text-foreground sm:mt-6 sm:text-4xl md:text-5xl">
          Your cart
        </h1>

        {items.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-white p-6 text-center shadow-md sm:mt-12 sm:p-12">
            <p className="text-foreground/60">Your cart is empty.</p>
            <Link
              href={ROUTES.SHOP}
              className="mt-4 inline-block text-sm font-semibold uppercase tracking-wide text-primary underline-offset-4 hover:underline"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:mt-10 sm:gap-10 lg:grid-cols-5 lg:gap-12 lg:items-start">
            <div className="space-y-3 sm:space-y-4 lg:col-span-3">
              {items.map((item) => (
                <CartItemCard key={`${item.id}-${item.size ?? "nosize"}-${item.color ?? "nocolor"}`} item={item} />
              ))}
            </div>
            <div className="lg:col-span-2">
              <OrderSummary subtotal={subtotal} discountRate={DISCOUNT_RATE} deliveryFee={DELIVERY_FEE} />
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
