"use client";

import { useState, useTransition } from "react";
import { Minus, Plus, ShoppingCart, Loader2 } from "lucide-react";
import { addToCartAction } from "@/lib/cart-actions";
import { cn } from "@/lib/utils";

interface ProductControlsProps {
  productId: string;
  maxQuantity: number;
}

export function ProductControls({ productId, maxQuantity }: ProductControlsProps) {
  const [quantity, setQuantity] = useState(1);
  const [isPending, startTransition] = useTransition();

  function handleAddToCart() {
    startTransition(async () => {
      const result = await addToCartAction(productId, quantity);
      if (!result.success) {
        alert(result.error ?? "Failed to add to cart");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-neutral-400">Qty</span>
        <div className="flex items-center rounded-lg border border-neutral-700 bg-neutral-900">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1 || isPending}
            className="flex h-9 w-9 items-center justify-center text-neutral-400 transition-colors hover:text-white disabled:opacity-30"
            aria-label="Decrease quantity"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <input
            type="number"
            min={1}
            max={maxQuantity}
            value={quantity}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              if (!isNaN(val)) setQuantity(Math.min(Math.max(1, val), maxQuantity));
            }}
            className="h-9 w-12 border-x border-neutral-700 bg-transparent text-center text-sm text-white outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(maxQuantity, q + 1))}
            disabled={quantity >= maxQuantity || isPending}
            className="flex h-9 w-9 items-center justify-center text-neutral-400 transition-colors hover:text-white disabled:opacity-30"
            aria-label="Increase quantity"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <button
        onClick={handleAddToCart}
        disabled={isPending}
        className={cn(
          "flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all",
          "bg-white text-black hover:bg-neutral-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        )}
      >
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <ShoppingCart className="h-4 w-4" />
        )}
        {isPending ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
}
