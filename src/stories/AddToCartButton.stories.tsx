import type { Meta, StoryObj } from "@storybook/react";
import { AddToCartButton } from "@/components/design-system/AddToCartButton";

const meta: Meta<typeof AddToCartButton> = {
  title: "Design System/AddToCartButton",
  component: AddToCartButton,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Primary CTA button for adding products to the cart. Cycles through idle → loading → added states. Full-width, black background.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AddToCartButton>;

/** Default idle state. Click to see loading → added animation. */
export const Default: Story = {
  args: {
    onAddToCart: () => new Promise((res) => setTimeout(res, 1000)),
  },
};

/** Disabled state — shown when product is out of stock. */
export const Disabled: Story = {
  args: {
    disabled: true,
    onAddToCart: undefined,
  },
};

/** External loading state controlled by parent. */
export const Loading: Story = {
  args: {
    loading: true,
  },
};
