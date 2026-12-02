import { PaginationLink } from "./PaginationLink.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: PaginationLink,

  args: {
    children: ">",
  },
} satisfies Meta<typeof PaginationLink>

export default meta

type Story = StoryObj<typeof PaginationLink>

export const NotLinked: Story = {
  args: {
    page: undefined,
  },
}
export const tLinked: Story = {
  args: {
    page: "1",
  },
}
