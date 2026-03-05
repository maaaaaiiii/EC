import type { Meta, StoryObj } from "@storybook/react";
import { ProductGrid } from "@/components/design-system/ProductGrid";
import { products } from "@/lib/products";

const meta: Meta<typeof ProductGrid> = {
  title: "Design System/ProductGrid",
  component: ProductGrid,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Responsive product grid. Supports 2/3/4 column layouts, skeleton loading state, and empty state. Uses semantic <ul> for accessibility.",
      },
    },
  },
  argTypes: {
    columns: { control: "select", options: [2, 3, 4] },
    showQuickAdd: { control: "boolean" },
    showRating: { control: "boolean" },
    loading: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof ProductGrid>;

export const FourColumns: Story = {
  args: { products, columns: 4, showQuickAdd: true },
};

export const TwoColumns: Story = {
  args: { products: products.slice(0, 4), columns: 2, showQuickAdd: true },
};

export const WithRating: Story = {
  args: { products: products.slice(0, 4), columns: 4, showRating: true },
};

export const Loading: Story = {
  args: { products: [], loading: true, skeletonCount: 8, columns: 4 },
};

export const Empty: Story = {
  args: { products: [], loading: false, columns: 4 },
};
