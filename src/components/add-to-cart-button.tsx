"use client";

import { useTransition } from "react";
import { ShoppingCart, Loader2 } from "lucide-react";
import { addToCartAction } from "@/lib/cart-actions";
import { cn } from "@/lib/utils";

interface AddToCartButtonProps {
  productId: string;
  disabled?: boolean;
}

export function AddToCartButton({ productId, disabled }: AddToCartButtonProps) {
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    const quantityInput = document.querySelector<HTMLInputElement>(
      'input[name="quantity"]'
    );
    const quantity = quantityInput ? parseInt(quantityInput.value, 10) : 1;

    startTransition(async () => {
      const result = await addToCartAction(productId, quantity);
      if (!result.success) {
        alert(result.error ?? "Failed to add to cart");
      }
    });
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isPending}
      className={cn(
        "flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all",
        disabled
          ? "cursor-not-allowed bg-neutral-800 text-neutral-500"
          : "bg-white text-black hover:bg-neutral-200 active:scale-[0.98]"
      )}
    >
      {isPending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <ShoppingCart className="h-4 w-4" />
      )}
      {isPending ? "Adding..." : "Add to Cart"}
    </button>
  );
}