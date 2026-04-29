import { getProductStock } from "@/lib/api";
import { StockIndicator } from "@/components/stock-indicator";
import { QuantitySelector } from "@/components/quantity-selector";
import { AddToCartButton } from "@/components/add-to-cart-button";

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

      {stock.inStock && (
        <QuantitySelector max={stock.stock} />
      )}

      <AddToCartButton productId={productId} disabled={!stock.inStock} />
    </div>
  );
}