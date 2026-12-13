import { expect, within } from "storybook/test"

import meta, { FoundEn } from "./ChangeLog.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const testMeta = {
  ...meta,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

const LOG_LINK_NAME = /\bfeat\(oxlint-config\): add rule$/u
const NOT_FOUND_TEXT = /No results found\./u

export const TestForFound: Story = {
  ...FoundEn,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("link", { name: LOG_LINK_NAME })).toBeInTheDocument()
    await expect(canvas.getByText("Page 2")).toBeInTheDocument()
    await expect(canvas.queryByText(NOT_FOUND_TEXT)).not.toBeInTheDocument()
  },
}
