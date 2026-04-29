"use client";

import Image from "next/image";
import { useTransition } from "react";
import { Minus, Plus, Trash2, Loader2 } from "lucide-react";
import type { CartItemWithProduct } from "@/lib/types";
import { updateCartItemAction, removeCartItemAction } from "@/lib/cart-actions";
import { formatPrice } from "@/lib/utils";

function CartItem({ item }: { item: CartItemWithProduct }) {
  const [isPending, startTransition] = useTransition();

  function handleUpdate(newQuantity: number) {
    startTransition(async () => {
      await updateCartItemAction(item.productId, newQuantity);
    });
  }

  function handleRemove() {
    startTransition(async () => {
      await removeCartItemAction(item.productId);
    });
  }

  return (
    <div className="flex gap-4 rounded-lg border border-neutral-800 bg-neutral-900 p-4">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-neutral-800">
        {item.product.images[0] && (
          <Image
            src={item.product.images[0]}
            alt={item.product.name}
            fill
            className="object-cover"
            sizes="80px"
          />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <h3 className="truncate text-sm font-medium text-white">
            {item.product.name}
          </h3>
          <p className="text-sm text-neutral-400">
            {formatPrice(item.product.price)} each
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button
              onClick={() => handleUpdate(item.quantity - 1)}
              disabled={isPending || item.quantity <= 1}
              className="flex h-7 w-7 items-center justify-center rounded border border-neutral-700 text-neutral-400 transition-colors hover:text-white disabled:opacity-30"
              aria-label="Decrease quantity"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-8 text-center text-sm text-white">
              {isPending ? (
                <Loader2 className="mx-auto h-3 w-3 animate-spin" />
              ) : (
                item.quantity
              )}
            </span>
            <button
              onClick={() => handleUpdate(item.quantity + 1)}
              disabled={isPending}
              className="flex h-7 w-7 items-center justify-center rounded border border-neutral-700 text-neutral-400 transition-colors hover:text-white disabled:opacity-30"
              aria-label="Increase quantity"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-white">
              {formatPrice(item.lineTotal)}
            </span>
            <button
              onClick={handleRemove}
              disabled={isPending}
              className="flex h-7 w-7 items-center justify-center rounded text-neutral-500 transition-colors hover:text-red-400 disabled:opacity-30"
              aria-label="Remove item"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CartItems({ items }: { items: CartItemWithProduct[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <CartItem key={item.productId} item={item} />
      ))}
    </div>
  );
}