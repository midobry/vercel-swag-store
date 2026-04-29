import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProducts } from "@/lib/api";
import { ProductCard } from "@/components/product-card";
import { PromoBanner, PromoBannerSkeleton } from "@/components/promo-banner";
import HeroCanvas from "@/components/hero-canvas";

async function FeaturedProducts() {
  const { data: products } = await getFeaturedProducts();
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function FeaturedProductsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse rounded-lg border border-neutral-800 bg-neutral-900"
        >
          <div className="aspect-square rounded-t-lg bg-neutral-800" />
          <div className="space-y-2 p-4">
            <div className="h-4 w-3/4 rounded bg-neutral-800" />
            <div className="h-4 w-1/3 rounded bg-neutral-800" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-24">
        <HeroCanvas />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Code. Deploy. Wear.
          </h1>
          <p className="mt-4 text-lg text-neutral-400 sm:text-xl">
            Premium gear for developers who mean business.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link
              href="/search"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
            >
              Browse Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="pb-12">
        <Suspense fallback={<PromoBannerSkeleton />}>
          <PromoBanner />
        </Suspense>
      </section>

      {/* Featured Products */}
      <section className="pb-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Featured Products</h2>
          <Link
            href="/search"
            className="text-sm font-medium text-neutral-400 transition-colors hover:text-white"
          >
            View all →
          </Link>
        </div>
        <Suspense fallback={<FeaturedProductsSkeleton />}>
          <FeaturedProducts />
        </Suspense>
      </section>
    </div>
  );
}
