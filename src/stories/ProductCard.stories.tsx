import type { Meta, StoryObj } from "@storybook/react";
import { ProductCard } from "@/components/design-system/ProductCard";
import type { Product } from "@/types/product";

const sampleProduct: Product = {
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
  ],
  badges: ["new"],
  rating: 4.5,
  reviewCount: 128,
  inStock: true,
};

const meta: Meta<typeof ProductCard> = {
  title: "Design System/ProductCard",
  component: ProductCard,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Core product card component for the clothing EC design system. Displays product image, badges, pricing, ratings, and color swatches. Supports wishlist toggle and quick-add interactions.",
      },
    },
  },
  argTypes: {
    showQuickAdd: {
      control: "boolean",
      description: "Show a quick-add-to-cart button on hover",
    },
  },
};

export default meta;
type Story = StoryObj<typeof ProductCard>;

/** Default state — in stock, with badges and sale price. */
export const Default: Story = {
  args: {
    product: sampleProduct,
    showQuickAdd: true,
  },
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
};

/** On-sale product — shows original price, discount %, and SALE badge. */
export const OnSale: Story = {
  args: {
    product: {
      ...sampleProduct,
      id: "2",
      slug: "slim-chino-on-sale",
      name: "Slim Chino Pants",
      brand: "Urban Edge",
      price: 7800,
      originalPrice: 9800,
      badges: ["sale"],
      images: [
        "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80",
      ],
      colors: [
        { name: "Khaki", hex: "#C3A882" },
        { name: "Navy", hex: "#1E3A5F" },
      ],
    },
    showQuickAdd: true,
  },
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
};

/** Bestseller — multiple badges and a high rating. */
export const Bestseller: Story = {
  args: {
    product: {
      ...sampleProduct,
      id: "3",
      slug: "wool-overcoat",
      name: "Wool Blend Overcoat",
      brand: "Atelier Nord",
      price: 28000,
      badges: ["bestseller"],
      rating: 4.8,
      reviewCount: 212,
      images: [
        "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",
      ],
      colors: [
        { name: "Camel", hex: "#C19A6B" },
        { name: "Charcoal", hex: "#36454F" },
      ],
    },
    showQuickAdd: true,
  },
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
};

/** Out of stock — shows overlay and disables quick-add. */
export const OutOfStock: Story = {
  args: {
    product: {
      ...sampleProduct,
      id: "4",
      slug: "jogger-pants",
      name: "Tapered Jogger Pants",
      brand: "Urban Edge",
      price: 5800,
      badges: [],
      inStock: false,
      images: [
        "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80",
      ],
    },
    showQuickAdd: true,
  },
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
};

/** Limited edition — multiple badges (NEW + LIMITED). */
export const LimitedEdition: Story = {
  args: {
    product: {
      ...sampleProduct,
      id: "5",
      slug: "leather-sneakers",
      name: "Minimalist Leather Sneakers",
      brand: "Step & Stone",
      price: 18500,
      badges: ["new", "limited"],
      rating: 4.6,
      reviewCount: 67,
      images: [
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
      ],
      colors: [
        { name: "White", hex: "#F5F5F5" },
        { name: "Black", hex: "#1A1A1A" },
      ],
    },
    showQuickAdd: true,
  },
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
};

/** Grid — shows how multiple cards look together in a product grid. */
export const Grid: Story = {
  render: () => {
    const gridProducts: Product[] = [
      sampleProduct,
      {
        ...sampleProduct,
        id: "2",
        slug: "sale-item",
        name: "Slim Chino Pants",
        brand: "Urban Edge",
        price: 7800,
        originalPrice: 9800,
        badges: ["sale"],
        images: ["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80"],
        colors: [{ name: "Khaki", hex: "#C3A882" }, { name: "Navy", hex: "#1E3A5F" }],
      },
      {
        ...sampleProduct,
        id: "3",
        slug: "overcoat",
        name: "Wool Blend Overcoat",
        brand: "Atelier Nord",
        price: 28000,
        badges: ["bestseller"],
        images: ["https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80"],
        colors: [{ name: "Camel", hex: "#C19A6B" }],
        rating: 4.8,
        reviewCount: 212,
      },
      {
        ...sampleProduct,
        id: "4",
        slug: "sneakers",
        name: "Minimalist Leather Sneakers",
        brand: "Step & Stone",
        price: 18500,
        badges: ["new", "limited"],
        images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80"],
        colors: [{ name: "White", hex: "#F5F5F5" }, { name: "Black", hex: "#1A1A1A" }],
      },
    ];

    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl">
        {gridProducts.map((p) => (
          <ProductCard key={p.id} product={p} showQuickAdd />
        ))}
      </div>
    );
  },
  parameters: {
    layout: "padded",
  },
};
