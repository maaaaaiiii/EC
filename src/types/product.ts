export type ProductCategory =
  | "tops"
  | "bottoms"
  | "outerwear"
  | "footwear"
  | "accessories";

export type ProductSize = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export type ProductColor = {
  name: string;
  hex: string;
};

export type ProductBadgeVariant = "new" | "sale" | "limited" | "bestseller";

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  originalPrice?: number;
  currency: string;
  category: ProductCategory;
  sizes: ProductSize[];
  colors: ProductColor[];
  images: string[];
  badges?: ProductBadgeVariant[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  slug: string;
}
