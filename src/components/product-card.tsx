import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group rounded-lg border border-neutral-800 bg-neutral-900 transition-all hover:border-neutral-600 hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden rounded-t-lg bg-neutral-800">
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-neutral-600">
            No image
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-sm font-medium text-white truncate">
          {product.name}
        </h3>
        <p className="mt-1 text-sm font-semibold text-neutral-300">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}