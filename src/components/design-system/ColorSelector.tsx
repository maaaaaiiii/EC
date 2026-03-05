"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductColor } from "@/types/product";

export interface ColorSelectorProps {
  colors: ProductColor[];
  selected: ProductColor | null;
  onChange: (color: ProductColor) => void;
  className?: string;
}

/**
 * ColorSelector — circular swatch buttons for color selection.
 *
 * Matches ATELIER design: round swatches with check mark on selected,
 * color name label shown next to the "カラー" heading.
 *
 * Accessibility:
 * - `role="radiogroup"` with `aria-label`
 * - Each swatch: `role="radio"`, `aria-checked`, `aria-label` with color name
 */
export function ColorSelector({
  colors,
  selected,
  onChange,
  className,
}: ColorSelectorProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center gap-1.5">
        <span className="text-sm text-gray-700">カラー</span>
        {selected && (
          <span className="text-sm text-gray-500">— {selected.name}</span>
        )}
      </div>

      <div
        role="radiogroup"
        aria-label="カラーを選択"
        className="flex gap-2 flex-wrap"
      >
        {colors.map((color) => {
          const isSelected = selected?.name === color.name;
          const isLight = isLightColor(color.hex);

          return (
            <button
              key={color.name}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={color.name}
              onClick={() => onChange(color)}
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-900",
                isSelected
                  ? "ring-2 ring-offset-2 ring-gray-700"
                  : "ring-1 ring-gray-200 hover:ring-gray-400"
              )}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            >
              {isSelected && (
                <Check
                  className={cn(
                    "w-3.5 h-3.5",
                    isLight ? "text-gray-900" : "text-white"
                  )}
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

/** Returns true if the hex color is perceptually light (to choose dark check icon) */
function isLightColor(hex: string): boolean {
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  // Perceived luminance
  return r * 0.299 + g * 0.587 + b * 0.114 > 186;
}
