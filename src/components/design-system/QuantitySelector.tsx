"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface QuantitySelectorProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  className?: string;
}

/**
 * QuantitySelector — stepper control for product quantity.
 *
 * Matches ATELIER design: outlined box, minus/plus buttons flanking a centered count.
 *
 * Accessibility:
 * - `role="group"` with `aria-label`
 * - Buttons use `aria-label` and `aria-disabled`
 * - Count displayed in an `output` element linked to the group
 */
export function QuantitySelector({
  value,
  min = 1,
  max = 99,
  onChange,
  className,
}: QuantitySelectorProps) {
  const canDecrement = value > min;
  const canIncrement = value < max;

  return (
    <div
      role="group"
      aria-label="数量"
      className={cn("flex items-center", className)}
    >
      <div className="flex items-center border border-gray-300 rounded">
        <button
          type="button"
          onClick={() => canDecrement && onChange(value - 1)}
          disabled={!canDecrement}
          aria-label="数量を減らす"
          aria-disabled={!canDecrement}
          className={cn(
            "w-10 h-10 flex items-center justify-center transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-900 rounded-l",
            canDecrement
              ? "text-gray-700 hover:bg-gray-50 cursor-pointer"
              : "text-gray-300 cursor-not-allowed"
          )}
        >
          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <output
          aria-live="polite"
          aria-atomic="true"
          aria-label={`数量: ${value}`}
          className="w-10 h-10 flex items-center justify-center text-sm font-medium text-gray-900 border-x border-gray-300 select-none"
        >
          {value}
        </output>

        <button
          type="button"
          onClick={() => canIncrement && onChange(value + 1)}
          disabled={!canIncrement}
          aria-label="数量を増やす"
          aria-disabled={!canIncrement}
          className={cn(
            "w-10 h-10 flex items-center justify-center transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-900 rounded-r",
            canIncrement
              ? "text-gray-700 hover:bg-gray-50 cursor-pointer"
              : "text-gray-300 cursor-not-allowed"
          )}
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
