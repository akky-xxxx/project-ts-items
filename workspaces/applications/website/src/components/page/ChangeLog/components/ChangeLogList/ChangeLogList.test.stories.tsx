import { expect, within } from "storybook/test"

import meta, { En, WithoutDate } from "./ChangeLogList.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const testMeta = {
  ...meta,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

const LOG_LINK_NAME = /\bfeat\(oxlint-config\): add rule$/u

export const TestForWithDate: Story = {
  ...En,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const link = canvas.getByRole("link", { name: LOG_LINK_NAME })
    await expect(link).toHaveAttribute("href", "https://example.com/1")
    const time = link.querySelector("time")
    await expect(time).toHaveTextContent("01/03/2026")
    await expect(time).toHaveAttribute("datetime", "2026-01-03T12:00:00Z")
  },
}

export const TestForWithoutDate: Story = {
  ...WithoutDate,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("link", { name: "oxlint-config-v1.1.0" })).toBeInTheDocument()
    await expect(canvasElement.querySelector("time")).not.toBeInTheDocument()
  },
}
