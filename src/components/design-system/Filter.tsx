"use client";

import { cn } from "@/lib/utils";
import { categories } from "@/lib/products";

type CategoryValue = (typeof categories)[number]["value"];

export type SortOption = "newest" | "price-asc" | "price-desc" | "popular";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "新着順" },
  { value: "popular", label: "人気順" },
  { value: "price-asc", label: "価格が安い順" },
  { value: "price-desc", label: "価格が高い順" },
];

export interface FilterProps {
  selectedCategory: CategoryValue;
  onCategoryChange: (value: CategoryValue) => void;
  selectedSort: SortOption;
  onSortChange: (value: SortOption) => void;
  totalCount: number;
  className?: string;
}

/**
 * Filter — category tabs + sort selector for the product list page.
 *
 * Matches ATELIER design: horizontal category pills (left), item count + sort (right).
 *
 * Accessibility:
 * - Category tabs: `role="tablist"` / `role="tab"` / `aria-selected`
 * - Sort: native `<select>` with `<label>` (screen reader friendly)
 * - Total count uses `aria-live="polite"`
 */
export function Filter({
  selectedCategory,
  onCategoryChange,
  selectedSort,
  onSortChange,
  totalCount,
  className,
}: FilterProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 flex-wrap py-3 border-b border-gray-200",
        className
      )}
    >
      {/* Category tabs */}
      <div
        role="tablist"
        aria-label="カテゴリーで絞り込む"
        className="flex gap-1 flex-wrap"
      >
        {categories.map((cat) => {
          const isSelected = cat.value === selectedCategory;
          return (
            <button
              key={cat.value}
              role="tab"
              aria-selected={isSelected}
              onClick={() => onCategoryChange(cat.value as CategoryValue)}
              className={cn(
                "px-4 py-1.5 text-sm rounded-full border transition-colors duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-1",
                isSelected
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-600 border-gray-300 hover:border-gray-500 hover:text-gray-900"
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Right: count + sort */}
      <div className="flex items-center gap-3">
        <span
          className="text-xs text-gray-500 whitespace-nowrap"
          aria-live="polite"
          aria-atomic="true"
        >
          {totalCount}件
        </span>

        <div className="flex items-center gap-1.5">
          <label htmlFor="product-sort" className="sr-only">
            並び替え
          </label>
          <select
            id="product-sort"
            value={selectedSort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className={cn(
              "text-sm text-gray-700 bg-white border border-gray-300 rounded px-2 py-1.5 pr-7 appearance-none",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900",
              "bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E\")] bg-no-repeat bg-[right_0.5rem_center]"
            )}
            aria-label="並び替え"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
