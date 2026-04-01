"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Check,
  CreditCard,
  Lock,
  MapPin,
  Package,
  ShieldCheck,
  Truck,
  User,
} from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { ROUTES } from "@/constants";
import { formatPrice } from "@/utils/format";
import { cn } from "@/lib/utils";

const DISCOUNT_RATE = 0.2;
const DELIVERY_FEE = 15;

const STEPS = [
  { id: 1, label: "Information", icon: User },
  { id: 2, label: "Shipping", icon: Truck },
  { id: 3, label: "Payment", icon: CreditCard },
] as const;

const SHIPPING_OPTIONS = [
  { id: "standard", label: "Standard Shipping", time: "5–7 business days", price: 15 },
  { id: "express", label: "Express Shipping", time: "2–3 business days", price: 25 },
  { id: "overnight", label: "Overnight Shipping", time: "Next business day", price: 45 },
] as const;

const TRUST = [
  { icon: Lock, label: "SSL Encrypted" },
  { icon: ShieldCheck, label: "Secure Checkout" },
  { icon: Package, label: "Easy Returns" },
] as const;

const INPUT =
  "w-full rounded-xl border border-foreground/12 bg-background px-4 py-3 text-sm outline-none placeholder:text-foreground/35 focus:border-foreground/30 transition-colors";

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const [step, setStep] = useState(1);
  const [shipping, setShipping] = useState("standard");
  const [placed, setPlaced] = useState(false);

  const shippingCost =
    SHIPPING_OPTIONS.find((o) => o.id === shipping)?.price ?? DELIVERY_FEE;

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items],
  );
  const discount = subtotal * DISCOUNT_RATE;
  const total = Math.max(0, subtotal - discount + shippingCost);

  if (items.length === 0 && !placed) {
    return (
      <div className="min-h-full">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pt-10 lg:px-8">
          <div className="mt-8 flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-sm sm:mt-12 sm:p-14">
            <Package className="h-12 w-12 text-foreground/20" />
            <p className="mt-5 text-lg font-semibold text-foreground">
              Your cart is empty
            </p>
            <p className="mt-1.5 max-w-xs text-sm text-foreground/50">
              Add some items to your cart before proceeding to checkout.
            </p>
            <Link
              href={ROUTES.SHOP}
              className="mt-6 rounded-full bg-foreground px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Browse Shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="min-h-full">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pt-10 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-sm sm:mt-12 sm:p-14"
          >
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <Check className="h-8 w-8 text-green-600" />
            </span>
            <h2 className="mt-5 text-2xl font-bold text-foreground">
              Order Confirmed!
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-foreground/55">
              Thank you for your purchase. We&apos;ve sent a confirmation email
              with your order details. Your items will be shipped soon.
            </p>
            <p className="mt-4 text-xs text-foreground/40">
              Order #ATL-{Math.random().toString(36).slice(2, 8).toUpperCase()}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={ROUTES.SHOP}
                className="rounded-full bg-foreground px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Continue Shopping
              </Link>
              <Link
                href={ROUTES.HOME}
                className="rounded-full border border-foreground/20 px-8 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground/40"
              >
                Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 sm:pt-10 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-foreground/45">
          <Link href={ROUTES.HOME} className="hover:text-foreground/70">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <Link href={ROUTES.CART} className="hover:text-foreground/70">
            Cart
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-foreground/55">Checkout</span>
        </nav>

        <div className="mt-4 flex items-center gap-3 sm:mt-6">
          <Link
            href={ROUTES.CART}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/15 text-foreground/50 transition-colors hover:border-foreground/30 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Checkout
          </h1>
        </div>

        {/* Steps */}
        <div className="mt-6 flex items-center gap-2 sm:mt-8 sm:gap-3">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2 sm:gap-3">
              {i > 0 && (
                <div
                  className={cn(
                    "h-px w-6 sm:w-10",
                    step > s.id - 1
                      ? "bg-foreground"
                      : "bg-foreground/15",
                  )}
                />
              )}
              <button
                onClick={() => s.id < step && setStep(s.id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all sm:px-4 sm:py-2 sm:text-sm",
                  step === s.id
                    ? "bg-foreground text-white shadow-sm"
                    : step > s.id
                      ? "bg-foreground/10 text-foreground"
                      : "bg-foreground/5 text-foreground/40",
                )}
              >
                <s.icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{s.label}</span>
                <span className="sm:hidden">{s.id}</span>
              </button>
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-5 lg:gap-10 lg:items-start">
          {/* Left: Form steps */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="info"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                >
                  <InformationStep onNext={() => setStep(2)} />
                </motion.div>
              )}
              {step === 2 && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                >
                  <ShippingStep
                    selected={shipping}
                    onSelect={setShipping}
                    onNext={() => setStep(3)}
                    onBack={() => setStep(1)}
                  />
                </motion.div>
              )}
              {step === 3 && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                >
                  <PaymentStep
                    total={total}
                    onBack={() => setStep(2)}
                    onPlace={() => setPlaced(true)}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Order summary */}
          <div className="lg:col-span-2">
            <aside className="rounded-2xl bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-24">
              <h2 className="text-base font-bold text-foreground">
                Order Summary
              </h2>

              <div className="mt-4 max-h-[280px] space-y-3 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.size}-${item.color}`}
                    className="flex gap-3"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-foreground/5">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-[10px] font-bold text-white">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">
                        {item.name}
                      </p>
                      {(item.size || item.color) && (
                        <p className="text-xs text-foreground/45">
                          {item.size && `Size: ${item.size}`}
                          {item.size && item.color && " · "}
                          {item.color && `Color: ${item.color}`}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 border-t border-foreground/8 pt-4">
                <dl className="space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-foreground/55">Subtotal</dt>
                    <dd className="font-medium tabular-nums">
                      {formatPrice(subtotal)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-foreground/55">
                      Discount ({Math.round(DISCOUNT_RATE * 100)}%)
                    </dt>
                    <dd className="font-medium tabular-nums text-red-500">
                      −{formatPrice(discount)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-foreground/55">Shipping</dt>
                    <dd className="font-medium tabular-nums">
                      {formatPrice(shippingCost)}
                    </dd>
                  </div>
                </dl>
                <div className="mt-4 border-t border-foreground/8 pt-4">
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="text-xl font-bold tabular-nums text-foreground">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-center gap-4 border-t border-foreground/8 pt-4">
                {TRUST.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-1.5 text-foreground/40"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span className="text-[11px] font-medium">{label}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

function InformationStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-white">
            <User className="h-4 w-4" />
          </span>
          <h3 className="text-base font-bold text-foreground">
            Contact Information
          </h3>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Email Address
            </label>
            <input
              type="email"
              className={INPUT}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Phone Number
            </label>
            <input
              type="tel"
              className={INPUT}
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-white">
            <MapPin className="h-4 w-4" />
          </span>
          <h3 className="text-base font-bold text-foreground">
            Shipping Address
          </h3>
        </div>

        <div className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                First Name
              </label>
              <input className={INPUT} placeholder="John" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Last Name
              </label>
              <input className={INPUT} placeholder="Doe" />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Street Address
            </label>
            <input className={INPUT} placeholder="123 Main Street" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Apartment, suite, etc. (optional)
            </label>
            <input className={INPUT} placeholder="Apt 4B" />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                City
              </label>
              <input className={INPUT} placeholder="Toronto" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Province
              </label>
              <input className={INPUT} placeholder="Ontario" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Postal Code
              </label>
              <input className={INPUT} placeholder="M5V 2T6" />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Country
            </label>
            <input className={INPUT} placeholder="Canada" defaultValue="Canada" />
          </div>
        </div>
      </div>

      <button
        onClick={onNext}
        className="w-full rounded-full bg-foreground py-4 text-sm font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
      >
        Continue to Shipping
      </button>
    </div>
  );
}

function ShippingStep({
  selected,
  onSelect,
  onNext,
  onBack,
}: {
  selected: string;
  onSelect: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-white">
            <Truck className="h-4 w-4" />
          </span>
          <h3 className="text-base font-bold text-foreground">
            Shipping Method
          </h3>
        </div>

        <div className="mt-5 space-y-3">
          {SHIPPING_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => onSelect(opt.id)}
              className={cn(
                "flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all",
                selected === opt.id
                  ? "border-foreground bg-foreground/3 shadow-sm"
                  : "border-foreground/12 hover:border-foreground/25",
              )}
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors",
                    selected === opt.id
                      ? "border-foreground bg-foreground"
                      : "border-foreground/25",
                  )}
                >
                  {selected === opt.id && (
                    <Check className="h-3 w-3 text-white" />
                  )}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {opt.label}
                  </p>
                  <p className="text-xs text-foreground/50">{opt.time}</p>
                </div>
              </div>
              <span className="text-sm font-bold tabular-nums text-foreground">
                {formatPrice(opt.price)}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          onClick={onBack}
          className="w-full rounded-full border border-foreground/20 py-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/40 sm:w-auto sm:px-8"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="w-full rounded-full bg-foreground py-4 text-sm font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-90 sm:flex-1"
        >
          Continue to Payment
        </button>
      </div>
    </div>
  );
}

function PaymentStep({
  total,
  onBack,
  onPlace,
}: {
  total: number;
  onBack: () => void;
  onPlace: () => void;
}) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-white">
            <CreditCard className="h-4 w-4" />
          </span>
          <h3 className="text-base font-bold text-foreground">
            Payment Details
          </h3>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Card Number
            </label>
            <input
              className={INPUT}
              placeholder="1234 5678 9012 3456"
              maxLength={19}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Name on Card
            </label>
            <input className={INPUT} placeholder="John Doe" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Expiry Date
              </label>
              <input className={INPUT} placeholder="MM / YY" maxLength={7} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                CVC
              </label>
              <input
                className={INPUT}
                placeholder="123"
                maxLength={4}
                type="password"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-foreground/8 bg-foreground/3 p-4">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-foreground/40" />
          <p className="text-xs leading-relaxed text-foreground/55">
            Your payment information is encrypted and secure. We never store
            your card details on our servers.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          onClick={onBack}
          className="w-full rounded-full border border-foreground/20 py-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/40 sm:w-auto sm:px-8"
        >
          Back
        </button>
        <button
          onClick={onPlace}
          className="w-full rounded-full bg-foreground py-4 text-sm font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-90 sm:flex-1"
        >
          Pay {formatPrice(total)}
        </button>
      </div>
    </div>
  );
}
