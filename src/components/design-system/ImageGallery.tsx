"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface ImageGalleryProps {
  images: string[];
  alt: string;
  className?: string;
}

/**
 * ImageGallery — main product image with thumbnail strip.
 *
 * Matches ATELIER design: large main image (left), 4 thumbnails (bottom row).
 *
 * Accessibility:
 * - Main image has descriptive `alt`
 * - Thumbnail buttons have `aria-label` and `aria-pressed`
 * - Keyboard navigable thumbnail strip
 */
export function ImageGallery({ images, alt, className }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {/* Main image */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100">
        <Image
          src={images[activeIndex] ?? images[0]}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div
          role="group"
          aria-label="商品画像一覧"
          className="grid grid-cols-4 gap-2"
        >
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`画像 ${i + 1} を表示`}
              aria-pressed={i === activeIndex}
              className={cn(
                "relative aspect-square overflow-hidden bg-gray-100",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-900",
                "transition-opacity",
                i === activeIndex
                  ? "ring-1 ring-gray-900"
                  : "opacity-60 hover:opacity-90"
              )}
            >
              <Image
                src={src}
                alt={`${alt} — ${i + 1}`}
                fill
                sizes="15vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
