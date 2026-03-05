"use client";

import { useState, useMemo } from "react";
import { ProductGrid } from "@/components/design-system/ProductGrid";
import { Filter } from "@/components/design-system/Filter";
import { products, categories } from "@/lib/products";
import type { ProductCategory } from "@/types/product";
import type { SortOption } from "@/components/design-system/Filter";

type CategoryValue = "all" | ProductCategory;

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryValue>("all");
  const [selectedSort, setSelectedSort] = useState<SortOption>("newest");

  const filtered = useMemo(() => {
    let list =
      selectedCategory === "all"
        ? products
        : products.filter((p) => p.category === selectedCategory);

    switch (selectedSort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "popular":
        list = [...list].sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      default:
        break;
    }
    return list;
  }, [selectedCategory, selectedSort]);

  return (
    <main className="min-h-screen bg-white">
      {/* Page header */}
      <div className="border-b border-gray-200 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-2xl font-medium text-gray-900">Collection</h1>
          <p className="mt-1 text-sm text-gray-500">
            タイムレスなエッセンシャル、丁寧に仕上げたコレクション
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter bar */}
        <Filter
          selectedCategory={selectedCategory}
          onCategoryChange={(v) => setSelectedCategory(v as CategoryValue)}
          selectedSort={selectedSort}
          onSortChange={setSelectedSort}
          totalCount={filtered.length}
        />

        {/* Grid */}
        <div className="py-8">
          <ProductGrid products={filtered} columns={4} showQuickAdd />
        </div>
      </div>
    </main>
  );
}
