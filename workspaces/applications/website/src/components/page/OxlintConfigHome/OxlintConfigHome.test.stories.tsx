import { expect, within } from "storybook/test"

import meta, { En } from "./OxlintConfigHome.stories.tsx"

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
    await expect(heading1Texts).toStrictEqual(["@ts-items/oxlint-config"])
    await expect(heading2Texts).toStrictEqual(["Introduction", "Overview"])
  },
}

export const TestForPageDescriptionParagraph: Story = {
  ...En,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const descriptionElement = canvas.getByText(/Shareable configuration for oxlint/u).closest("p")
    await expect(descriptionElement).not.toBeNull()
  },
}

export const TestForBackgroundDescriptionParagraph: Story = {
  ...En,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const descriptionElement = canvas.getByText(/It helps keep code maintainable/u).closest("p")
    await expect(descriptionElement).not.toBeNull()
  },
}
