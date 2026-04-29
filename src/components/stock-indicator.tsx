import { cn } from "@/lib/utils";
import type { StockInfo } from "@/lib/types";

export function StockIndicator({ stock }: { stock: StockInfo }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          stock.inStock
            ? stock.lowStock
              ? "bg-yellow-500"
              : "bg-green-500"
            : "bg-red-500"
        )}
      />
      <span
        className={cn(
          "text-sm font-medium",
          stock.inStock
            ? stock.lowStock
              ? "text-yellow-400"
              : "text-green-400"
            : "text-red-400"
        )}
      >
        {stock.inStock
          ? stock.lowStock
            ? `Low stock — ${stock.stock} left`
            : `In stock — ${stock.stock} available`
          : "Out of stock"}
      </span>
    </div>
  );
}

export function StockIndicatorSkeleton() {
  return (
    <div className="flex animate-pulse items-center gap-2">
      <div className="h-2 w-2 rounded-full bg-neutral-700" />
      <div className="h-4 w-32 rounded bg-neutral-800" />
    </div>
  );
}
