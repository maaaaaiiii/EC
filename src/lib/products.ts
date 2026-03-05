import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    slug: "classic-white-tee",
    name: "Classic White Tee",
    brand: "Essentials",
    description:
      "A timeless staple crafted from 100% organic cotton. Soft, breathable, and perfectly fitted.",
    price: 3200,
    currency: "JPY",
    category: "tops",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Black", hex: "#1A1A1A" },
      { name: "Gray", hex: "#9CA3AF" },
    ],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80",
    ],
    badges: ["new"],
    rating: 4.5,
    reviewCount: 128,
    inStock: true,
  },
  {
    id: "2",
    slug: "slim-chino-pants",
    name: "Slim Chino Pants",
    brand: "Urban Edge",
    description:
      "Clean-cut chino trousers with a modern slim silhouette. Versatile enough for office or weekend.",
    price: 7800,
    originalPrice: 9800,
    currency: "JPY",
    category: "bottoms",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Khaki", hex: "#C3A882" },
      { name: "Navy", hex: "#1E3A5F" },
      { name: "Olive", hex: "#556B2F" },
    ],
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80",
    ],
    badges: ["sale"],
    rating: 4.3,
    reviewCount: 84,
    inStock: true,
  },
  {
    id: "3",
    slug: "wool-blend-overcoat",
    name: "Wool Blend Overcoat",
    brand: "Atelier Nord",
    description:
      "Luxurious wool-blend overcoat with a structured silhouette. The perfect outer layer for cold months.",
    price: 28000,
    currency: "JPY",
    category: "outerwear",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Camel", hex: "#C19A6B" },
      { name: "Charcoal", hex: "#36454F" },
    ],
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",
    ],
    badges: ["bestseller"],
    rating: 4.8,
    reviewCount: 212,
    inStock: true,
  },
  {
    id: "4",
    slug: "leather-sneakers",
    name: "Minimalist Leather Sneakers",
    brand: "Step & Stone",
    description:
      "Handcrafted from full-grain leather with a vulcanized rubber sole. Classic minimalist design.",
    price: 18500,
    currency: "JPY",
    category: "footwear",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "White", hex: "#F5F5F5" },
      { name: "Black", hex: "#1A1A1A" },
    ],
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    ],
    badges: ["new", "limited"],
    rating: 4.6,
    reviewCount: 67,
    inStock: true,
  },
  {
    id: "5",
    slug: "linen-button-shirt",
    name: "Relaxed Linen Shirt",
    brand: "Essentials",
    description:
      "Easy-going linen shirt with a relaxed fit. Natural texture that gets better with every wash.",
    price: 6500,
    originalPrice: 8200,
    currency: "JPY",
    category: "tops",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Cream", hex: "#FFFDD0" },
      { name: "Sky Blue", hex: "#87CEEB" },
      { name: "Sage", hex: "#8FAF8A" },
    ],
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
    ],
    badges: ["sale"],
    rating: 4.2,
    reviewCount: 95,
    inStock: true,
  },
  {
    id: "6",
    slug: "canvas-tote-bag",
    name: "Heavy Canvas Tote",
    brand: "Carry Co.",
    description:
      "Durable 12oz canvas tote with reinforced handles. Roomy enough for daily essentials.",
    price: 4200,
    currency: "JPY",
    category: "accessories",
    sizes: ["M"],
    colors: [
      { name: "Natural", hex: "#DDD5C0" },
      { name: "Black", hex: "#1A1A1A" },
    ],
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    ],
    rating: 4.4,
    reviewCount: 156,
    inStock: true,
  },
  {
    id: "7",
    slug: "denim-jacket",
    name: "Vintage Wash Denim Jacket",
    brand: "Blue Mill",
    description:
      "Classic denim jacket with vintage wash finish. A wardrobe icon that never goes out of style.",
    price: 12800,
    currency: "JPY",
    category: "outerwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Light Wash", hex: "#B0C4DE" },
      { name: "Dark Wash", hex: "#2C3E6B" },
    ],
    images: [
      "https://images.unsplash.com/photo-1601333144130-8cbb312386b6?w=600&q=80",
    ],
    rating: 4.7,
    reviewCount: 189,
    inStock: true,
  },
  {
    id: "8",
    slug: "jogger-pants",
    name: "Tapered Jogger Pants",
    brand: "Urban Edge",
    description:
      "Athletic-inspired joggers with a tapered leg and comfortable elastic waistband.",
    price: 5800,
    currency: "JPY",
    category: "bottoms",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Heather Gray", hex: "#9CA3AF" },
      { name: "Black", hex: "#1A1A1A" },
      { name: "Navy", hex: "#1E3A5F" },
    ],
    images: [
      "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80",
    ],
    badges: ["new"],
    rating: 4.1,
    reviewCount: 43,
    inStock: false,
  },
];

export const categories = [
  { value: "all", label: "All" },
  { value: "tops", label: "Tops" },
  { value: "bottoms", label: "Bottoms" },
  { value: "outerwear", label: "Outerwear" },
  { value: "footwear", label: "Footwear" },
  { value: "accessories", label: "Accessories" },
] as const;

export function formatPrice(price: number, currency: string): string {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
  }).format(price);
}

export function getDiscountPercent(
  price: number,
  originalPrice: number
): number {
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
