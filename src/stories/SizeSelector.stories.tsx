import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { SizeSelector } from "@/components/design-system/SizeSelector";
import type { ProductSize } from "@/types/product";

const meta: Meta<typeof SizeSelector> = {
  title: "Design System/SizeSelector",
  component: SizeSelector,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Toggle-button group for selecting product size. Selected = black fill, sold-out = crossed out and disabled. Includes size guide link.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof SizeSelector>;

function Controlled({ soldOut = [] }: { soldOut?: ProductSize[] }) {
  const [selected, setSelected] = useState<ProductSize | null>(null);
  return (
    <SizeSelector
      sizes={["XS", "S", "M", "L", "XL"]}
      selected={selected}
      onChange={setSelected}
      soldOut={soldOut}
    />
  );
}

export const Default: Story = { render: () => <Controlled /> };

export const WithSoldOut: Story = {
  render: () => <Controlled soldOut={["XS", "XL"]} />,
};
