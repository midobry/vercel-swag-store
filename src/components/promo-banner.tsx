import { getActivePromotion } from "@/lib/api";
import { Tag } from "lucide-react";

export async function PromoBanner() {
  const { data: promo } = await getActivePromotion();

  return (
    <div className="rounded-lg border border-neutral-800 bg-gradient-to-r from-neutral-900 to-neutral-800 p-4 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
          <Tag className="h-5 w-5 text-white" />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-white sm:text-base">
            {promo.title}
          </h3>
          <p className="mt-1 text-sm text-neutral-400">{promo.description}</p>
          <div className="mt-2 inline-flex items-center gap-2">
            <span className="rounded bg-white/10 px-2 py-0.5 text-xs font-mono font-bold text-white">
              {promo.code}
            </span>
            <span className="text-xs text-neutral-500">
              {promo.discountPercent}% off
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PromoBannerSkeleton() {
  return (
    <div className="animate-pulse rounded-lg border border-neutral-800 bg-neutral-900 p-4 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-full bg-neutral-800" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-1/3 rounded bg-neutral-800" />
          <div className="h-3 w-2/3 rounded bg-neutral-800" />
          <div className="h-5 w-24 rounded bg-neutral-800" />
        </div>
      </div>
    </div>
  );
}
