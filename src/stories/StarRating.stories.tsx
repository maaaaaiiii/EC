import type { Meta, StoryObj } from "@storybook/react";
import { StarRating } from "@/components/design-system/StarRating";

const meta: Meta<typeof StarRating> = {
  title: "Design System/StarRating",
  component: StarRating,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Star rating display component. Supports full and half stars, with accessible aria-label.",
      },
    },
  },
  argTypes: {
    rating: { control: { type: "range", min: 0, max: 5, step: 0.5 } },
    size: { control: "select", options: ["sm", "md"] },
  },
};

export default meta;
type Story = StoryObj<typeof StarRating>;

export const FiveStar: Story = {
  args: { rating: 5, reviewCount: 200 },
};

export const HalfStar: Story = {
  args: { rating: 4.5, reviewCount: 128 },
};

export const ThreeStar: Story = {
  args: { rating: 3, reviewCount: 44 },
};

export const NoReviews: Story = {
  args: { rating: 4.2 },
};
