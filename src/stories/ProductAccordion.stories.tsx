import type { Meta, StoryObj } from "@storybook/react";
import { ProductAccordion } from "@/components/design-system/ProductAccordion";

const SECTIONS = [
  {
    id: "details",
    title: "商品詳細",
    content:
      "オーガニックコットン100%使用。ドロップショルダーのリラックスしたオーバーサイズフィット。チェストポケット、白蝶貝ボタン付き。洗濯機使用可。",
  },
  {
    id: "size-fit",
    title: "サイズ&フィット",
    content:
      "モデル身長185cm、Mサイズ着用。ドロップショルダーのリラックスフィット。よりタイトなシルエットをお好みの場合はワンサイズ下をおすすめします。",
  },
  {
    id: "shipping",
    title: "配送&返品",
    content:
      "¥10,000以上のご注文で送料無料。お急ぎ便もご利用いただけます。ご購入から30日以内の返品無料、未着用・タグ付きの商品に限ります。",
  },
];

const meta: Meta<typeof ProductAccordion> = {
  title: "Design System/ProductAccordion",
  component: ProductAccordion,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Collapsible detail sections for the product page. Built on shadcn/ui Accordion (Radix UI). First section open by default.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ProductAccordion>;

export const Default: Story = {
  args: { sections: SECTIONS },
};

export const AllSections: Story = {
  args: {
    sections: SECTIONS,
    defaultOpen: "size-fit",
  },
};
