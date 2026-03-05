import type { Meta, StoryObj } from "@storybook/react";
import { WishlistButton } from "@/components/design-system/WishlistButton";

const meta: Meta<typeof WishlistButton> = {
  title: "Design System/WishlistButton",
  component: WishlistButton,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Outlined secondary button to toggle wishlist state. Heart icon turns red when active. Full-width, white background.",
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
type Story = StoryObj<typeof WishlistButton>;

/** Default — not yet wishlisted. Click to toggle. */
export const Default: Story = {
  args: { defaultWishlisted: false },
};

/** Already wishlisted. */
export const Wishlisted: Story = {
  args: { defaultWishlisted: true },
};
