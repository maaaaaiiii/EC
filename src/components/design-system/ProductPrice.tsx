import { cn } from "@/lib/utils";
import { formatPrice, getDiscountPercent } from "@/lib/products";

interface ProductPriceProps {
  price: number;
  originalPrice?: number;
  currency: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * ProductPrice - displays current price, original price (if on sale), and discount %.
 * Accessible: uses <del> for strikethrough and aria-label for screen readers.
 */
export function ProductPrice({
  price,
  originalPrice,
  currency,
  className,
  size = "md",
}: ProductPriceProps) {
  const isOnSale = originalPrice !== undefined && originalPrice > price;
  const discountPercent = isOnSale
    ? getDiscountPercent(price, originalPrice!)
    : 0;

  const sizeClasses = {
    sm: { price: "text-sm", original: "text-xs", badge: "text-[10px]" },
    md: { price: "text-base", original: "text-sm", badge: "text-xs" },
    lg: { price: "text-xl", original: "text-base", badge: "text-sm" },
  };

  return (
    <div
      className={cn("flex items-baseline gap-2 flex-wrap", className)}
      aria-label={
        isOnSale
          ? `Sale price ${formatPrice(price, currency)}, original price ${formatPrice(originalPrice!, currency)}, ${discountPercent}% off`
          : `Price ${formatPrice(price, currency)}`
      }
    >
      <span
        className={cn(
          "font-semibold",
          sizeClasses[size].price,
          isOnSale ? "text-red-600" : "text-foreground"
        )}
        aria-hidden="true"
      >
        {formatPrice(price, currency)}
      </span>
      {isOnSale && (
        <>
          <del
            className={cn(
              "text-muted-foreground font-normal",
              sizeClasses[size].original
            )}
            aria-hidden="true"
          >
            {formatPrice(originalPrice!, currency)}
          </del>
          <span
            className={cn(
              "font-medium text-red-500",
              sizeClasses[size].badge
            )}
            aria-hidden="true"
          >
            -{discountPercent}%
          </span>
        </>
      )}
    </div>
  );
}
