import type { Metadata } from "next";
import { Suspense } from "react";
import { getCategories, searchProducts, getProducts } from "@/lib/api";
import { ProductCard } from "@/components/product-card";
import { SearchForm } from "@/components/search-form";
import { Package } from "lucide-react";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the Vercel Swag Store catalog.",
};

interface SearchPageProps {
  searchParams: Promise<{ q?: string; category?: string }>;
}

async function SearchResults({
  query,
  category,
}: {
  query?: string;
  category?: string;
}) {
  const hasSearch = !!(query || category);

  const { data: products } = hasSearch
    ? await searchProducts({ search: query, category, limit: 5 })
    : await getProducts({ limit: 8 });

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <Package className="mb-4 h-12 w-12 text-neutral-600" />
        <h3 className="text-lg font-medium text-white">No products found</h3>
        <p className="mt-1 text-sm text-neutral-400">
          Try adjusting your search or filter to find what you&apos;re looking for.
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-4 text-sm text-neutral-500">
        {hasSearch
          ? `Showing ${products.length} result${products.length !== 1 ? "s" : ""}`
          : `Showing ${products.length} products`}
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

function SearchResultsSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-4 w-32 animate-pulse rounded bg-neutral-800" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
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
    </div>
  );
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q, category } = await searchParams;
  const { data: categories } = await getCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold text-white">Search Products</h1>

      <div className="mb-8">
        <Suspense>
          <SearchForm categories={categories} />
        </Suspense>
      </div>

      <Suspense
        key={`${q ?? ""}-${category ?? ""}`}
        fallback={<SearchResultsSkeleton />}
      >
        <SearchResults query={q} category={category} />
      </Suspense>
    </div>
  );
}
