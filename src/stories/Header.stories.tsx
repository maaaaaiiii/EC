import type { Meta, StoryObj } from "@storybook/react";
import { Header } from "@/components/design-system/Header";

const meta: Meta<typeof Header> = {
  title: "Design System/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Sticky site header with logo, horizontal navigation, and icon actions. Includes a mobile hamburger menu. Cart count badge appears when cartCount > 0.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Header>;

export const Default: Story = {
  args: { cartCount: 0 },
};

export const WithCartItems: Story = {
  args: { cartCount: 3 },
};

export const ManyCartItems: Story = {
  args: { cartCount: 12 },
};
