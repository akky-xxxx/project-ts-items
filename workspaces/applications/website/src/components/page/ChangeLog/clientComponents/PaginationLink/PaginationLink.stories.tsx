import { PaginationLink } from "./PaginationLink.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: PaginationLink,

  argTypes: {
    children: { description: "表示する内容" },
    page: {
      description:
        "リンク先のページ番号(現在の URL の page クエリを置き換える)。undefined のときはリンクにしない",
    },
  },
  args: {
    children: ">",
  },
} satisfies Meta<typeof PaginationLink>

export default meta

type Story = StoryObj<typeof meta>

export const NotLinked: Story = {
  args: {
    page: undefined,
  },
}
export const Linked: Story = {
  args: {
    page: "1",
  },
}
