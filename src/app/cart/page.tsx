import type { Metadata } from "next";
import Link from "next/link";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { getCartFromCookie } from "@/lib/cart-actions";
import { CartItems } from "@/components/cart-items";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Cart",
  description: "Your shopping cart.",
};

export default async function CartPage() {
  const cart = await getCartFromCookie();
  const isEmpty = !cart || cart.items.length === 0;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold text-white">Shopping Cart</h1>

      {isEmpty ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <ShoppingCart className="mb-4 h-12 w-12 text-neutral-600" />
          <h3 className="text-lg font-medium text-white">
            Your cart is empty
          </h3>
          <p className="mt-1 text-sm text-neutral-400">
            Add some items to get started.
          </p>
          <Link
            href="/search"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          <CartItems items={cart.items} />

          <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-400">
                Subtotal ({cart.totalItems} item{cart.totalItems !== 1 ? "s" : ""})
              </span>
              <span className="text-xl font-bold text-white">
                {formatPrice(cart.subtotal)}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Link
              href="/search"
              className="inline-flex items-center gap-1 text-sm text-neutral-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
