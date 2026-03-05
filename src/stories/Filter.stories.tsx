import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Filter } from "@/components/design-system/Filter";
import type { SortOption } from "@/components/design-system/Filter";

const meta: Meta<typeof Filter> = {
  title: "Design System/Filter",
  component: Filter,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Category tab bar + sort select for the product list page. Category tabs use role=tablist/tab for accessibility. Sort uses a native <select> with a visible label.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Filter>;

function Controlled() {
  const [category, setCategory] = useState<"all">("all");
  const [sort, setSort] = useState<SortOption>("newest");

  return (
    <Filter
      selectedCategory={category}
      onCategoryChange={(v) => setCategory(v as "all")}
      selectedSort={sort}
      onSortChange={setSort}
      totalCount={24}
    />
  );
}

export const Default: Story = { render: () => <Controlled /> };
