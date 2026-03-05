import type { Meta, StoryObj } from "@storybook/react";
import { ProductPrice } from "@/components/design-system/ProductPrice";

const meta: Meta<typeof ProductPrice> = {
  title: "Design System/ProductPrice",
  component: ProductPrice,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Displays product price with optional original price for sale items. Shows discount percentage automatically.",
      },
    },
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
};

export default meta;
type Story = StoryObj<typeof ProductPrice>;

export const Regular: Story = {
  args: { price: 3200, currency: "JPY", size: "md" },
};

export const OnSale: Story = {
  args: { price: 7800, originalPrice: 9800, currency: "JPY", size: "md" },
};

export const LargeOnSale: Story = {
  args: { price: 7800, originalPrice: 9800, currency: "JPY", size: "lg" },
};

export const Small: Story = {
  args: { price: 3200, originalPrice: 4500, currency: "JPY", size: "sm" },
};
