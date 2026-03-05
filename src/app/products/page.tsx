"use client";

import { useState, useMemo } from "react";
import { ProductCard } from "@/components/design-system/ProductCard";
import { ProductCardSkeleton } from "@/components/design-system/ProductCardSkeleton";
import { CategoryFilter } from "@/components/design-system/CategoryFilter";
import { products, categories } from "@/lib/products";
import type { ProductCategory } from "@/types/product";

type CategoryValue = "all" | ProductCategory;

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryValue>("all");
  const [isLoading] = useState(false);

  const filtered = useMemo(() => {
    if (selectedCategory === "all") return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <main className="min-h-screen bg-background">
      {/* Page header */}
      <section className="border-b border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Collection
          </h1>
          <p className="mt-2 text-muted-foreground text-sm sm:text-base max-w-xl">
            Timeless essentials, thoughtfully crafted. Discover pieces that move
            with you through every season.
          </p>
        </div>
      </section>

      {/* Filters */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <CategoryFilter
            selected={selectedCategory}
            onChange={(v) => setSelectedCategory(v as CategoryValue)}
          />
          <span
            className="text-sm text-muted-foreground whitespace-nowrap"
            aria-live="polite"
            aria-atomic="true"
          >
            {filtered.length} item{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Product grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
            aria-label="Loading products"
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-24 text-center"
            role="status"
            aria-label="No products found"
          >
            <p className="text-lg font-medium text-foreground">
              No products found
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Try selecting a different category.
            </p>
          </div>
        ) : (
          <ul
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
            aria-label="Product list"
          >
            {filtered.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} showQuickAdd />
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
