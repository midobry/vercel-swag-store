"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  max: number;
  defaultValue?: number;
}

export function QuantitySelector({
  max,
  defaultValue = 1,
}: QuantitySelectorProps) {
  const [quantity, setQuantity] = useState(defaultValue);

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-neutral-400">Qty</span>
      <div className="flex items-center rounded-lg border border-neutral-700 bg-neutral-900">
        <button
          type="button"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          disabled={quantity <= 1}
          className="flex h-9 w-9 items-center justify-center text-neutral-400 transition-colors hover:text-white disabled:opacity-30"
          aria-label="Decrease quantity"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <input
          type="number"
          name="quantity"
          min={1}
          max={max}
          value={quantity}
          onChange={(e) => {
            const val = parseInt(e.target.value, 10);
            if (!isNaN(val)) setQuantity(Math.min(Math.max(1, val), max));
          }}
          className="h-9 w-12 border-x border-neutral-700 bg-transparent text-center text-sm text-white outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <button
          type="button"
          onClick={() => setQuantity((q) => Math.min(max, q + 1))}
          disabled={quantity >= max}
          className="flex h-9 w-9 items-center justify-center text-neutral-400 transition-colors hover:text-white disabled:opacity-30"
          aria-label="Increase quantity"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
