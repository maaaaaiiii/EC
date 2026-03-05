"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProductBadge } from "./ProductBadge";
import { ProductPrice } from "./ProductPrice";
import { StarRating } from "./StarRating";
import type { Product } from "@/types/product";

export interface ProductCardProps {
  product: Product;
  /** Show a quick-add button on hover */
  showQuickAdd?: boolean;
  /** Show star rating below name */
  showRating?: boolean;
  className?: string;
}

/**
 * ProductCard — ATELIER-style product card for grids and carousels.
 *
 * Layout:
 * - Full-bleed product image (3:4 aspect)
 * - Floating badges (top-left) and wishlist (top-right)
 * - Below image: brand (small gray), name, price
 * - Hover: quick-add button slides up from bottom
 *
 * Accessibility:
 * - `<article>` landmark
 * - Image link has `aria-label`
 * - Wishlist uses `aria-pressed` + `aria-label`
 * - Out-of-stock overlay is communicated to screen readers
 */
export function ProductCard({
  product,
  showQuickAdd = true,
  showRating = false,
  className,
}: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted((v) => !v);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // In a real app, dispatch to cart store
  };

  return (
    <article
      className={cn("group relative", className)}
      aria-label={`${product.name} — ${product.brand}`}
    >
      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <Link
          href={`/products/${product.slug}`}
          className="block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-900"
          aria-label={`${product.name} — 詳細を見る`}
        >
          <Image
            src={imageError ? "/placeholder-product.svg" : product.images[0]}
            alt={`${product.name} ${product.brand}`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
        </Link>

        {/* Badges */}
        {product.badges && product.badges.length > 0 && (
          <div
            className="absolute top-2 left-2 flex flex-col gap-1"
            aria-hidden="true"
          >
            {product.badges.map((badge) => (
              <ProductBadge key={badge} variant={badge} />
            ))}
          </div>
        )}

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div
            className="absolute inset-0 bg-white/50 flex items-center justify-center"
            aria-label="売り切れ"
          >
            <span className="text-xs font-medium text-gray-600 bg-white/90 px-3 py-1.5 border border-gray-200">
              売り切れ
            </span>
          </div>
        )}

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          aria-label={
            wishlisted
              ? `${product.name}をお気に入りから削除`
              : `${product.name}をお気に入りに追加`
          }
          aria-pressed={wishlisted}
          className={cn(
            "absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center",
            "bg-white/80 backdrop-blur-sm border border-gray-200 hover:bg-white transition-all duration-200",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-1"
          )}
        >
          <Heart
            className={cn(
              "w-3.5 h-3.5 transition-colors duration-200",
              wishlisted ? "fill-red-500 text-red-500" : "text-gray-500"
            )}
            aria-hidden="true"
          />
        </button>

        {/* Quick add — slides up on hover */}
        {showQuickAdd && product.inStock && (
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
            <button
              onClick={handleQuickAdd}
              className="w-full py-3 text-xs font-medium tracking-wide text-white bg-gray-900/90 hover:bg-gray-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
              aria-label={`${product.name}をカートに追加`}
            >
              カートに入れる
            </button>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="mt-2.5 space-y-0.5">
        <p className="text-xs text-gray-500">{product.brand}</p>

        <Link
          href={`/products/${product.slug}`}
          className="block text-sm text-gray-900 hover:underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded"
          tabIndex={-1}
          aria-hidden="true"
        >
          <h3 className="font-normal leading-snug line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {showRating && (
          <StarRating
            rating={product.rating}
            reviewCount={product.reviewCount}
            className="mt-1"
          />
        )}

        <ProductPrice
          price={product.price}
          originalPrice={product.originalPrice}
          currency={product.currency}
          size="sm"
        />
      </div>
    </article>
  );
}
