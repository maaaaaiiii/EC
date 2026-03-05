"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface WishlistButtonProps {
  /** Initial wishlist state */
  defaultWishlisted?: boolean;
  onToggle?: (wishlisted: boolean) => void;
  /** Controlled mode */
  wishlisted?: boolean;
  className?: string;
}

/**
 * WishlistButton — outlined secondary CTA to toggle wishlist state.
 *
 * Matches ATELIER design: full-width, white background, outline border,
 * heart icon left, label text.
 *
 * Accessibility:
 * - `aria-pressed` reflects toggle state
 * - `aria-label` describes current action
 * - Live region announces change
 */
export function WishlistButton({
  defaultWishlisted = false,
  wishlisted: controlled,
  onToggle,
  className,
}: WishlistButtonProps) {
  const [internalState, setInternalState] = useState(defaultWishlisted);
  const isWishlisted = controlled !== undefined ? controlled : internalState;

  const handleToggle = () => {
    const next = !isWishlisted;
    if (controlled === undefined) setInternalState(next);
    onToggle?.(next);
  };

  return (
    <>
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {isWishlisted ? "お気に入りに追加しました" : ""}
      </div>
      <Button
        variant="outline"
        onClick={handleToggle}
        aria-pressed={isWishlisted}
        aria-label={
          isWishlisted ? "お気に入りから削除" : "お気に入りに追加"
        }
        className={cn(
          "w-full h-12 text-sm font-medium tracking-wide transition-all duration-200",
          "bg-white text-gray-900 border border-gray-300 hover:bg-gray-50 hover:border-gray-400",
          "focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2",
          className
        )}
      >
        <span className="flex items-center justify-center gap-2">
          <Heart
            className={cn(
              "w-4 h-4 transition-all duration-200",
              isWishlisted ? "fill-red-500 text-red-500" : "text-gray-700"
            )}
            aria-hidden="true"
          />
          {isWishlisted ? "お気に入りに追加済み" : "お気に入りに追加"}
        </span>
      </Button>
    </>
  );
}
