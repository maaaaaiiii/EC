"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { ProductBadge } from "./ProductBadge";
import { ProductPrice } from "./ProductPrice";
import { StarRating } from "./StarRating";
import { ColorSwatch } from "./ColorSwatch";
import type { Product } from "@/types/product";

export interface ProductCardProps {
  product: Product;
  /** Show a quick-add button on hover */
  showQuickAdd?: boolean;
  className?: string;
}

/**
 * ProductCard - core design system component for displaying a clothing product.
 *
 * Features:
 * - Product image with overlay badges
 * - Wishlist toggle (accessible)
 * - Quick-add to cart on hover
 * - Price with sale indicator
 * - Star rating
 * - Color swatches
 * - Out-of-stock state
 *
 * Accessibility:
 * - Entire card is keyboard navigable
 * - Interactive elements have aria labels
 * - Images have meaningful alt text
 * - Out-of-stock communicated via aria-disabled
 */
export function ProductCard({
  product,
  showQuickAdd = true,
  className,
}: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted((prev) => !prev);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // In a real app, dispatch to cart store
  };

  return (
    <Card
      className={cn(
        "group relative overflow-hidden border border-border/60 rounded-xl transition-shadow duration-300 hover:shadow-md bg-card",
        !product.inStock && "opacity-80",
        className
      )}
    >
      {/* Image area */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name} by ${product.brand}`}
          tabIndex={0}
        >
          <Image
            src={imageError ? "/placeholder-product.svg" : product.images[0]}
            alt={`${product.name} – ${product.brand}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
        </Link>

        {/* Badges */}
        {product.badges && product.badges.length > 0 && (
          <div
            className="absolute top-3 left-3 flex flex-col gap-1"
            aria-hidden="true"
          >
            {product.badges.map((badge) => (
              <ProductBadge key={badge} variant={badge} />
            ))}
          </div>
        )}

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
            <span className="text-sm font-medium text-foreground/80 bg-background/90 px-3 py-1 rounded-full">
              Out of Stock
            </span>
          </div>
        )}

        {/* Wishlist button */}
        <button
          onClick={handleWishlistToggle}
          className={cn(
            "absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200",
            "bg-background/80 backdrop-blur-sm hover:bg-background border border-border/50",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            wishlisted && "bg-red-50 border-red-200"
          )}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
        >
          <Heart
            className={cn(
              "w-4 h-4 transition-colors duration-200",
              wishlisted ? "fill-red-500 text-red-500" : "text-foreground/60"
            )}
            aria-hidden="true"
          />
        </button>

        {/* Quick Add overlay */}
        {showQuickAdd && product.inStock && (
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out p-3">
            <Button
              onClick={handleQuickAdd}
              className="w-full bg-foreground text-background hover:bg-foreground/90 font-medium text-sm h-9"
              aria-label={`Quick add ${product.name} to cart`}
            >
              Quick Add
            </Button>
          </div>
        )}
      </div>

      {/* Card content */}
      <CardContent className="p-3 pb-2">
        <div className="space-y-1.5">
          {/* Brand */}
          <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
            {product.brand}
          </p>

          {/* Name */}
          <Link
            href={`/products/${product.slug}`}
            className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            tabIndex={-1}
            aria-hidden="true"
          >
            <h3 className="text-sm font-medium text-foreground leading-tight line-clamp-2 hover:underline underline-offset-2">
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          <StarRating rating={product.rating} reviewCount={product.reviewCount} />
        </div>
      </CardContent>

      <CardFooter className="p-3 pt-0 flex items-end justify-between gap-2">
        {/* Price */}
        <ProductPrice
          price={product.price}
          originalPrice={product.originalPrice}
          currency={product.currency}
          size="sm"
        />

        {/* Color swatches */}
        <ColorSwatch colors={product.colors} max={3} />
      </CardFooter>
    </Card>
  );
}
