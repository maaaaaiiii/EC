import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { QuantitySelector } from "@/components/design-system/QuantitySelector";

const meta: Meta<typeof QuantitySelector> = {
  title: "Design System/QuantitySelector",
  component: QuantitySelector,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Stepper control for product quantity. Minus/plus buttons flank a centered count. Min/max enforce boundaries.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof QuantitySelector>;

function ControlledQuantity({ min = 1, max = 99, initial = 1 }) {
  const [value, setValue] = useState(initial);
  return <QuantitySelector value={value} min={min} max={max} onChange={setValue} />;
}

export const Default: Story = {
  render: () => <ControlledQuantity />,
};

export const AtMinimum: Story = {
  render: () => <ControlledQuantity min={1} initial={1} />,
};

export const AtMaximum: Story = {
  render: () => <ControlledQuantity max={5} initial={5} />,
};

export const HighCount: Story = {
  render: () => <ControlledQuantity initial={10} />,
};
