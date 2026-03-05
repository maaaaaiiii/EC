"use client";

import { useState, useMemo } from "react";
import { notFound } from "next/navigation";
import { use } from "react";
import {
  Breadcrumb,
  ImageGallery,
  ColorSelector,
  SizeSelector,
  QuantitySelector,
  AddToCartButton,
  WishlistButton,
  ProductAccordion,
  ProductGrid,
  StarRating,
} from "@/components/design-system";
import { products, formatPrice } from "@/lib/products";
import type { ProductSize } from "@/types/product";
import type { ProductColor } from "@/types/product";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

const ACCORDION_SECTIONS = (description: string) => [
  {
    id: "details",
    title: "商品詳細",
    content: description,
  },
  {
    id: "size-fit",
    title: "サイズ&フィット",
    content:
      "モデル身長185cm、Mサイズ着用。ドロップショルダーのリラックスフィット。よりタイトなシルエットをお好みの場合はワンサイズ下をおすすめします。",
  },
  {
    id: "shipping",
    title: "配送&返品",
    content:
      "¥10,000以上のご注文で送料無料。お急ぎ便もご利用いただけます。ご購入から30日以内の返品無料、未着用・タグ付きの商品に限ります。",
  },
];

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = use(params);
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(
    product.colors[0] ?? null
  );
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [quantity, setQuantity] = useState(1);

  const recommended = useMemo(
    () => products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4),
    [product]
  );

  const breadcrumbItems = [
    { label: "メンズ", href: "/products?category=mens" },
    { label: "シャツ", href: "/products?category=tops" },
    { label: product.name },
  ];

  const accordionSections = ACCORDION_SECTIONS(product.description);

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <Breadcrumb items={breadcrumbItems} className="mb-6" />

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: image gallery */}
          <ImageGallery
            images={product.images.length >= 2 ? product.images : [
              product.images[0],
              product.images[0],
              product.images[0],
              product.images[0],
            ]}
            alt={product.name}
          />

          {/* Right: product info */}
          <div className="flex flex-col gap-5">
            {/* Category label */}
            <p className="text-xs text-gray-500 uppercase tracking-widest">
              メンズ / シャツ
            </p>

            {/* Name & price */}
            <div className="space-y-2">
              <h1 className="text-2xl font-medium text-gray-900 leading-snug">
                {product.name}
              </h1>
              <p className="text-xl font-medium text-gray-900">
                {formatPrice(product.price, product.currency)}
              </p>
            </div>

            {/* Rating */}
            <StarRating
              rating={product.rating}
              reviewCount={product.reviewCount}
              size="md"
            />

            {/* Color */}
            <ColorSelector
              colors={product.colors}
              selected={selectedColor}
              onChange={setSelectedColor}
            />

            {/* Size */}
            <SizeSelector
              sizes={product.sizes}
              selected={selectedSize}
              onChange={setSelectedSize}
            />

            {/* Quantity */}
            <div className="space-y-2">
              <span className="text-sm text-gray-700">数量</span>
              <QuantitySelector
                value={quantity}
                onChange={setQuantity}
                min={1}
                max={10}
              />
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-2.5 pt-1">
              <AddToCartButton
                disabled={!product.inStock}
                onAddToCart={async () => {
                  // dispatch to cart store
                }}
              />
              <WishlistButton />
            </div>

            {/* Accordion */}
            <ProductAccordion sections={accordionSections} />
          </div>
        </div>

        {/* Recommended */}
        {recommended.length > 0 && (
          <section className="mt-20" aria-label="あなたにおすすめ">
            <h2 className="text-base font-medium text-gray-900 mb-6">
              あなたにおすすめ
            </h2>
            <ProductGrid
              products={recommended}
              columns={4}
              showQuickAdd
            />
          </section>
        )}
      </div>
    </main>
  );
}
