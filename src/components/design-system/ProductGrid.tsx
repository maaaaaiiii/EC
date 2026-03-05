import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "./ProductCardSkeleton";
import type { Product } from "@/types/product";

export interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  skeletonCount?: number;
  showQuickAdd?: boolean;
  showRating?: boolean;
  /** Grid column count override */
  columns?: 2 | 3 | 4;
  className?: string;
}

const columnClasses: Record<2 | 3 | 4, string> = {
  2: "grid-cols-2",
  3: "grid-cols-2 sm:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
};

/**
 * ProductGrid — responsive grid of ProductCards with skeleton loading state.
 *
 * Accessibility:
 * - `<ul>` semantics so screen readers announce item count
 * - `aria-busy` + `aria-label` during loading
 * - Empty state with `role="status"`
 */
export function ProductGrid({
  products,
  loading = false,
  skeletonCount = 8,
  showQuickAdd = true,
  showRating = false,
  columns = 4,
  className,
}: ProductGridProps) {
  const gridClass = columnClasses[columns];

  if (loading) {
    return (
      <div
        className={cn("grid gap-x-4 gap-y-8", gridClass, className)}
        aria-busy="true"
        aria-label="商品を読み込み中"
      >
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div
        role="status"
        aria-label="商品が見つかりませんでした"
        className="flex flex-col items-center justify-center py-24 text-center"
      >
        <p className="text-base font-medium text-gray-700">
          商品が見つかりませんでした
        </p>
        <p className="text-sm text-gray-400 mt-1">
          別のカテゴリーやフィルターをお試しください。
        </p>
      </div>
    );
  }

  return (
    <ul
      className={cn("grid gap-x-4 gap-y-8", gridClass, className)}
      aria-label="商品一覧"
    >
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            showQuickAdd={showQuickAdd}
            showRating={showRating}
          />
        </li>
      ))}
    </ul>
  );
}
