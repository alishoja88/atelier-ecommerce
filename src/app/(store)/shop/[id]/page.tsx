"use client";

import { use } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { useProduct } from "@/lib/queries";
import ImageGallery from "@/components/product-detail/ImageGallery";
import ProductInfo from "@/components/product-detail/ProductInfo";
import ProductTabs from "@/components/product-detail/ProductTabs";

const RelatedProducts = dynamic(
  () => import("@/components/product-detail/RelatedProducts"),
);

function Skeleton() {
  return (
    <div className="animate-pulse mt-8 grid gap-8 lg:grid-cols-2 lg:gap-14">
      <div className="rounded-2xl bg-foreground/5 aspect-3/4" />
      <div className="space-y-4 pt-2">
        <div className="flex gap-2">
          <div className="h-6 w-16 rounded-md bg-foreground/8" />
          <div className="h-6 w-24 rounded-md bg-foreground/8" />
        </div>
        <div className="h-10 w-3/4 rounded bg-foreground/10" />
        <div className="h-4 w-1/3 rounded bg-foreground/8" />
        <div className="h-6 w-1/4 rounded bg-foreground/10" />
        <div className="h-16 w-full rounded bg-foreground/5" />
        <div className="h-12 w-full rounded-full bg-foreground/10" />
        <div className="h-12 w-full rounded-full bg-foreground/5" />
        <div className="h-28 w-full rounded-xl bg-foreground/5" />
      </div>
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: product, isLoading, isError, refetch } = useProduct(id);

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-6 sm:pt-8 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-foreground/40">
          <Link href="/" className="hover:text-foreground/70">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-foreground/70">Shop</Link>
          {product && (
            <>
              <span>/</span>
              <span className="truncate text-foreground/60">{product.name}</span>
            </>
          )}
        </nav>

        {isLoading && <Skeleton />}

        {isError && (
          <div className="flex flex-col items-center gap-4 py-32 text-center">
            <p className="text-lg font-semibold">Product not found</p>
            <p className="text-sm text-foreground/50">
              We couldn&apos;t load this product.
            </p>
            <div className="flex gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium"
              >
                <ArrowLeft size={14} /> Back to Shop
              </Link>
              <button
                onClick={() => refetch()}
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-white"
              >
                <RefreshCw size={14} /> Retry
              </button>
            </div>
          </div>
        )}

        {product && (
          <>
            {/* Main product section */}
            <div className="mt-6 grid gap-6 sm:mt-8 sm:gap-10 lg:grid-cols-2 lg:gap-14">
              <ImageGallery
                images={[product.image, ...(product.images ?? [])]}
                badge={product.badge}
              />
              <ProductInfo product={product} />
            </div>

            {/* Tabs: Description, Details, Reviews */}
            <div className="mt-10 border-t border-foreground/8 pt-6 sm:mt-16 sm:pt-10">
              <ProductTabs product={product} />
            </div>

            {/* Related products */}
            <div className="mt-10 border-t border-foreground/8 pt-8 pb-4 sm:mt-16 sm:pt-12">
              <RelatedProducts currentId={id} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
