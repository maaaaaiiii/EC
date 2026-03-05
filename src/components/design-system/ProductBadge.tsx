import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ProductBadgeVariant } from "@/types/product";

const badgeConfig: Record<
  ProductBadgeVariant,
  { label: string; className: string }
> = {
  new: {
    label: "NEW",
    className:
      "bg-emerald-500 text-white hover:bg-emerald-600 border-transparent",
  },
  sale: {
    label: "SALE",
    className: "bg-red-500 text-white hover:bg-red-600 border-transparent",
  },
  limited: {
    label: "LIMITED",
    className:
      "bg-amber-500 text-white hover:bg-amber-600 border-transparent",
  },
  bestseller: {
    label: "BESTSELLER",
    className:
      "bg-violet-500 text-white hover:bg-violet-600 border-transparent",
  },
};

interface ProductBadgeProps {
  variant: ProductBadgeVariant;
  className?: string;
}

/**
 * ProductBadge - displays a status label for a product (NEW, SALE, LIMITED, BESTSELLER).
 * Accessible: uses semantic Badge component with visible text.
 */
export function ProductBadge({ variant, className }: ProductBadgeProps) {
  const config = badgeConfig[variant];
  return (
    <Badge
      className={cn("text-[10px] font-bold tracking-wider px-2 py-0.5", config.className, className)}
      aria-label={`Product label: ${config.label}`}
    >
      {config.label}
    </Badge>
  );
}
