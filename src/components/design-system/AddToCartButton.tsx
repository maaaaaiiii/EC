"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface AddToCartButtonProps {
  /** Called when the button is clicked */
  onAddToCart?: () => void | Promise<void>;
  /** Disable when out of stock */
  disabled?: boolean;
  /** Show loading state */
  loading?: boolean;
  className?: string;
}

/**
 * AddToCartButton — primary CTA for adding a product to the cart.
 *
 * States: idle → loading → added (2s) → idle
 * Matches ATELIER design: full-width, black background, white text.
 *
 * Accessibility:
 * - `aria-disabled` during loading/disabled
 * - `aria-busy` during loading
 * - `aria-live` region announces "カートに追加しました"
 */
export function AddToCartButton({
  onAddToCart,
  disabled = false,
  loading: externalLoading = false,
  className,
}: AddToCartButtonProps) {
  const [state, setState] = useState<"idle" | "loading" | "added">("idle");

  const isLoading = externalLoading || state === "loading";
  const isAdded = state === "added";
  const isDisabled = disabled || isLoading;

  const handleClick = async () => {
    if (isDisabled || isAdded) return;
    setState("loading");
    try {
      await onAddToCart?.();
      setState("added");
      setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("idle");
    }
  };

  return (
    <>
      {/* Live region for screen readers */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {isAdded ? "カートに追加しました" : ""}
      </div>

      <Button
        onClick={handleClick}
        disabled={isDisabled}
        aria-busy={isLoading}
        aria-label={
          isAdded
            ? "カートに追加しました"
            : isLoading
              ? "カートに追加中..."
              : "カートに入れる"
        }
        className={cn(
          "w-full h-12 text-sm font-medium tracking-wide transition-all duration-200",
          "bg-gray-900 text-white hover:bg-gray-800 border-0",
          "focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2",
          isAdded && "bg-gray-700",
          className
        )}
      >
        <span className="flex items-center justify-center gap-2">
          {isAdded ? (
            <>
              <Check className="w-4 h-4" aria-hidden="true" />
              カートに追加しました
            </>
          ) : isLoading ? (
            <>
              <span
                className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"
                aria-hidden="true"
              />
              追加中...
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              カートに入れる
            </>
          )}
        </span>
      </Button>
    </>
  );
}
