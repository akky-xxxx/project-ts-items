import { expect, userEvent, within } from "storybook/test"

import { EN_LOCALE_FOR_STORYBOOK } from "../../../tests/EN_LOCALE_FOR_STORYBOOK/EN_LOCALE_FOR_STORYBOOK.ts"
import { LARGE_VIEWPORT_FOR_STORYBOOK } from "../../../tests/LARGE_VIEWPORT_FOR_STORYBOOK/LARGE_VIEWPORT_FOR_STORYBOOK.ts"
import { MEDIUM_VIEWPORT_FOR_STORYBOOK } from "../../../tests/MEDIUM_VIEWPORT_FOR_STORYBOOK/MEDIUM_VIEWPORT_FOR_STORYBOOK.ts"
import { mergeStoryPresetsForStorybook } from "../../../tests/mergeStoryPresetsForStorybook/mergeStoryPresetsForStorybook.ts"
import { SMALL_VIEWPORT_FOR_STORYBOOK } from "../../../tests/SMALL_VIEWPORT_FOR_STORYBOOK/SMALL_VIEWPORT_FOR_STORYBOOK.ts"
import meta from "./Toc.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const testMeta = {
  ...meta,
  ...EN_LOCALE_FOR_STORYBOOK,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

/**
 * large ではボタンを出さず、見出しと項目を常に表示することを検証する
 */
export const TestForExpandedOnLarge: Story = {
  ...mergeStoryPresetsForStorybook(EN_LOCALE_FOR_STORYBOOK, LARGE_VIEWPORT_FOR_STORYBOOK),
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument()
    await expect(canvas.getByText("ON THIS PAGE", { selector: "p" })).toBeVisible()
    await expect(canvas.getByRole("link", { name: "about" })).toBeVisible()
  },
}

const expectCollapsible = async (canvasElement: HTMLElement) => {
  const canvas = within(canvasElement)
  const buttonElement = canvas.getByRole("button", { name: "ON THIS PAGE" })
  await expect(canvas.queryByRole("link", { name: "about" })).not.toBeInTheDocument()

  await userEvent.click(buttonElement)
  await expect(buttonElement).toHaveAttribute("aria-expanded", "true")
  await expect(canvas.getByRole("link", { name: "about" })).toBeVisible()
}

export const TestForCollapsibleOnMedium: Story = {
  ...mergeStoryPresetsForStorybook(EN_LOCALE_FOR_STORYBOOK, MEDIUM_VIEWPORT_FOR_STORYBOOK),
  play: async (context) => {
    await expectCollapsible(context.canvasElement)
  },
}

export const TestForCollapsibleOnSmall: Story = {
  ...mergeStoryPresetsForStorybook(EN_LOCALE_FOR_STORYBOOK, SMALL_VIEWPORT_FOR_STORYBOOK),
  play: async (context) => {
    await expectCollapsible(context.canvasElement)
  },
}

const MANY_ITEMS_COUNT = 60
const MAX_HEIGHT_RATIO = 0.4

/**
 * small で項目の多い目次を開いても、本文を画面外に押し出さないよう高さが抑えられることを検証する
 */
export const TestForLimitedHeightOnSmall: Story = {
  ...mergeStoryPresetsForStorybook(EN_LOCALE_FOR_STORYBOOK, SMALL_VIEWPORT_FOR_STORYBOOK),
  args: {
    items: [...Array.from({ length: MANY_ITEMS_COUNT }).keys()].map((index) => ({
      anchor: `#item-${index}`,
      text: `item-${index}`,
    })),
  },
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole("button", { name: "ON THIS PAGE" }))
    const navHeight = canvas.getByRole("navigation").getBoundingClientRect().height
    await expect(navHeight).toBeLessThanOrEqual(globalThis.innerHeight * MAX_HEIGHT_RATIO)
  },
}
