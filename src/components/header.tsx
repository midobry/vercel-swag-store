import Link from "next/link";
import { ShoppingCart, Search, Triangle } from "lucide-react";
import { Suspense } from "react";
import { getCartFromCookie } from "@/lib/cart-actions";

async function CartBadge() {
  const cart = await getCartFromCookie();
  const count = cart?.totalItems ?? 0;

  return (
    <Link
      href="/cart"
      className="relative flex items-center gap-1 text-sm font-medium text-neutral-300 transition-colors hover:text-white"
      aria-label={`Cart with ${count} items`}
    >
      <ShoppingCart className="h-5 w-5" />
      {count > 0 && (
        <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-bold text-black">
          {count}
        </span>
      )}
    </Link>
  );
}

function CartBadgeFallback() {
  return (
    <div className="relative flex items-center gap-1 text-neutral-500">
      <ShoppingCart className="h-5 w-5" />
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-800 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold text-white"
        >
          <Triangle className="h-5 w-5 fill-white" />
          <span className="hidden sm:inline">Vercel Swag Store</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-neutral-300 transition-colors hover:text-white"
          >
            Home
          </Link>
          <Link
            href="/search"
            className="flex items-center gap-1 text-sm font-medium text-neutral-300 transition-colors hover:text-white"
          >
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Search</span>
          </Link>
          <Suspense fallback={<CartBadgeFallback />}>
            <CartBadge />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}