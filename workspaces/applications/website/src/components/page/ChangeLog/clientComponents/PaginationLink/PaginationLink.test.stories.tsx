import { expect, within } from "storybook/test"

import meta, { Linked, NotLinked } from "./PaginationLink.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const testMeta = {
  ...meta,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

export const TestForNotLinked: Story = {
  ...NotLinked,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(canvas.getByText(">")).toBeInTheDocument()
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument()
  },
}

export const TestForLinked: Story = {
  ...Linked,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("link", { name: ">" })).toBeInTheDocument()
  },
}
