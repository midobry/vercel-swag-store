import { getProductStock } from "@/lib/api";
import { StockIndicator } from "@/components/stock-indicator";
import { ProductControls } from "@/components/product-controls";
import { ShoppingCart } from "lucide-react";

interface StockAwareControlsProps {
  productId: string;
  slug: string;
}

export async function StockAwareControls({
  productId,
  slug,
}: StockAwareControlsProps) {
  const { data: stock } = await getProductStock(slug);

  return (
    <div className="space-y-6">
      <StockIndicator stock={stock} />

      {stock.inStock ? (
        <ProductControls productId={productId} maxQuantity={stock.stock} />
      ) : (
        <button
          disabled
          className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-neutral-800 px-6 py-3 text-sm font-semibold text-neutral-500"
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </button>
      )}
    </div>
  );
}