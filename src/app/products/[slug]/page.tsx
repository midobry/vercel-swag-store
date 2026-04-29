import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { StockIndicatorSkeleton } from "@/components/stock-indicator";
import { StockAwareControls } from "./stock-aware-controls";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { data: product } = await getProduct(slug);
    return {
      title: product.name,
      description: product.description,
      openGraph: {
        title: product.name,
        description: product.description,
        images: product.images[0] ? [product.images[0]] : [],
      },
    };
  } catch {
    return { title: "Product not found" };
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  let product;
  try {
    const res = await getProduct(slug);
    product = res.data;
  } catch {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid gap-8 md:grid-cols-2 lg:gap-12">

        <div className="relative aspect-square overflow-hidden rounded-xl bg-neutral-900 border border-neutral-800">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-neutral-600">
              No image available
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="mb-2">
            <span className="inline-block rounded bg-neutral-800 px-2 py-0.5 text-xs font-medium text-neutral-400 capitalize">
              {product.category}
            </span>
          </div>

          <h1 className="text-3xl font-bold text-white">{product.name}</h1>

          <p className="mt-2 text-2xl font-semibold text-white">
            {formatPrice(product.price)}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-neutral-400">
            {product.description}
          </p>

          <div className="mt-6">
            <Suspense fallback={<StockIndicatorSkeleton />}>
              <StockAwareControls productId={product.id} slug={product.slug} />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
