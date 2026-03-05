import type { Meta, StoryObj } from "@storybook/react";
import { ProductBadge } from "@/components/design-system/ProductBadge";
import type { ProductBadgeVariant } from "@/types/product";

const meta: Meta<typeof ProductBadge> = {
  title: "Design System/ProductBadge",
  component: ProductBadge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Status badge for products. Variants: new (green), sale (red), limited (amber), bestseller (violet).",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["new", "sale", "limited", "bestseller"] satisfies ProductBadgeVariant[],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ProductBadge>;

export const New: Story = { args: { variant: "new" } };
export const Sale: Story = { args: { variant: "sale" } };
export const Limited: Story = { args: { variant: "limited" } };
export const Bestseller: Story = { args: { variant: "bestseller" } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-2 flex-wrap">
      <ProductBadge variant="new" />
      <ProductBadge variant="sale" />
      <ProductBadge variant="limited" />
      <ProductBadge variant="bestseller" />
    </div>
  ),
};
