"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { categories } from "@/lib/products";

type CategoryValue = (typeof categories)[number]["value"];

interface CategoryFilterProps {
  selected: CategoryValue;
  onChange: (value: CategoryValue) => void;
  className?: string;
}

/**
 * CategoryFilter - horizontal pill-style tab bar for filtering products by category.
 * Accessible: uses role="tablist" / role="tab" with aria-selected.
 */
export function CategoryFilter({
  selected,
  onChange,
  className,
}: CategoryFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter products by category"
      className={cn("flex gap-2 flex-wrap", className)}
    >
      {categories.map((cat) => {
        const isSelected = cat.value === selected;
        return (
          <Button
            key={cat.value}
            role="tab"
            aria-selected={isSelected}
            onClick={() => onChange(cat.value as CategoryValue)}
            variant={isSelected ? "default" : "outline"}
            size="sm"
            className={cn(
              "rounded-full text-sm font-medium transition-colors",
              isSelected
                ? "bg-foreground text-background hover:bg-foreground/90"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {cat.label}
          </Button>
        );
      })}
    </div>
  );
}
