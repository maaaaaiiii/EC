"use client";

import { cn } from "@/lib/utils";
import type { ProductSize } from "@/types/product";

export interface SizeSelectorProps {
  sizes: ProductSize[];
  selected: ProductSize | null;
  onChange: (size: ProductSize) => void;
  /** Sizes that are sold out */
  soldOut?: ProductSize[];
  onSizeGuideClick?: () => void;
  className?: string;
}

/**
 * SizeSelector — toggle-button group for selecting product size.
 *
 * Matches ATELIER design: outlined pill buttons, selected = black bg/white text,
 * sold out = gray + strikethrough, size guide link top-right.
 *
 * Accessibility:
 * - `role="radiogroup"` with `aria-label`
 * - Each button: `role="radio"`, `aria-checked`, `aria-disabled` for sold-out
 */
export function SizeSelector({
  sizes,
  selected,
  onChange,
  soldOut = [],
  onSizeGuideClick,
  className,
}: SizeSelectorProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-700">サイズ</span>
        <button
          type="button"
          onClick={onSizeGuideClick}
          className="text-xs text-gray-500 underline underline-offset-2 hover:text-gray-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded"
        >
          サイズガイド
        </button>
      </div>

      <div
        role="radiogroup"
        aria-label="サイズを選択"
        className="flex gap-2 flex-wrap"
      >
        {sizes.map((size) => {
          const isSelected = selected === size;
          const isSoldOut = soldOut.includes(size);

          return (
            <button
              key={size}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-disabled={isSoldOut}
              aria-label={`${size}${isSoldOut ? " — 売り切れ" : ""}`}
              onClick={() => !isSoldOut && onChange(size)}
              className={cn(
                "relative h-9 min-w-[44px] px-3 text-sm font-medium border transition-all duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-gray-900 rounded",
                isSelected
                  ? "bg-gray-900 text-white border-gray-900"
                  : isSoldOut
                    ? "bg-white text-gray-300 border-gray-200 cursor-not-allowed"
                    : "bg-white text-gray-700 border-gray-300 hover:border-gray-600 cursor-pointer"
              )}
            >
              {size}
              {isSoldOut && (
                <span
                  className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gray-300"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
