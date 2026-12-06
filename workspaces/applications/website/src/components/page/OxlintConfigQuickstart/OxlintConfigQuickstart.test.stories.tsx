import { expect, within } from "storybook/test"

import meta, { En } from "./OxlintConfigQuickstart.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const testMeta = {
  ...meta,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

export const TestForHeadingStructure: Story = {
  ...En,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const heading1Texts = canvas
      .getAllByRole("heading", { level: 1 })
      .map((element) => element.textContent)
    const heading2Texts = canvas
      .getAllByRole("heading", { level: 2 })
      .map((element) => element.textContent)
    await expect(heading1Texts).toStrictEqual(["Quickstart"])
    await expect(heading2Texts).toStrictEqual(["Installation", "Setup"])
  },
}

export const TestForCopyButtonLabel: Story = {
  ...En,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    // Install の Tab と Setup の CodeArea にそれぞれ1つずつある
    await expect(canvas.getAllByRole("button", { name: "Copy" })).toHaveLength(2)
  },
}
