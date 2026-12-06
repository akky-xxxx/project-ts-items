import { expect, userEvent, within } from "storybook/test"

import { DummyForStorybook } from "../../../tests/DummyForStorybook/DummyForStorybook.tsx"
import { LARGE_VIEWPORT_FOR_STORYBOOK } from "../../../tests/LARGE_VIEWPORT_FOR_STORYBOOK/LARGE_VIEWPORT_FOR_STORYBOOK.ts"
import { MEDIUM_VIEWPORT_FOR_STORYBOOK } from "../../../tests/MEDIUM_VIEWPORT_FOR_STORYBOOK/MEDIUM_VIEWPORT_FOR_STORYBOOK.ts"
import { SMALL_VIEWPORT_FOR_STORYBOOK } from "../../../tests/SMALL_VIEWPORT_FOR_STORYBOOK/SMALL_VIEWPORT_FOR_STORYBOOK.ts"
import meta from "./ResponsiveDisclosure.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { MouseEvent } from "react"

const testMeta = {
  ...meta,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

export const TestForCollapsedInitially: Story = {
  ...SMALL_VIEWPORT_FOR_STORYBOOK,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const buttonElement = canvas.getByRole("button", { name: "Menu" })
    const contentsElement = canvas.getByText("{children}")
    await expect(buttonElement).toHaveAttribute("aria-expanded", "false")
    await expect(buttonElement).toHaveAttribute("aria-controls", contentsElement.parentElement?.id)
    await expect(contentsElement).not.toBeVisible()
  },
}

export const TestForToggle: Story = {
  ...SMALL_VIEWPORT_FOR_STORYBOOK,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const buttonElement = canvas.getByRole("button", { name: "Menu" })
    await userEvent.click(buttonElement)
    await expect(buttonElement).toHaveAttribute("aria-expanded", "true")
    await expect(canvas.getByText("{children}")).toBeVisible()

    await userEvent.click(buttonElement)
    await expect(buttonElement).toHaveAttribute("aria-expanded", "false")
    await expect(canvas.getByText("{children}")).not.toBeVisible()
  },
}

export const TestForNotCollapsibleOnMedium: Story = {
  ...MEDIUM_VIEWPORT_FOR_STORYBOOK,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument()
    await expect(canvas.getByText("{children}")).toBeVisible()
  },
}

export const TestForSmallAndMediumOnMedium: Story = {
  ...MEDIUM_VIEWPORT_FOR_STORYBOOK,
  args: { collapsibleOn: "smallAndMedium" },
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("button", { name: "Menu" })).toBeVisible()
    await expect(canvas.getByText("{children}")).not.toBeVisible()
  },
}

export const TestForSmallAndMediumOnLarge: Story = {
  ...LARGE_VIEWPORT_FOR_STORYBOOK,
  args: { collapsibleOn: "smallAndMedium" },
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument()
    await expect(canvas.getByText("{children}")).toBeVisible()
  },
}

/** テストのページ自体が遷移しないよう、リンクの既定の動作を止める */
const preventNavigation = (event: MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault()
}

/** small で開いた状態から、children 内のリンクを押すと閉じ、リンク以外を押しても閉じない */
export const TestForCloseOnLinkClick: Story = {
  ...SMALL_VIEWPORT_FOR_STORYBOOK,
  args: {
    children: (
      <div>
        <a href="#dummy-anchor" onClick={preventNavigation}>
          <span>link</span>
        </a>
        <DummyForStorybook label="children" />
      </div>
    ),
  },
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const buttonElement = canvas.getByRole("button", { name: "Menu" })
    await userEvent.click(buttonElement)
    await expect(buttonElement).toHaveAttribute("aria-expanded", "true")

    await userEvent.click(canvas.getByText("{children}"))
    await expect(buttonElement).toHaveAttribute("aria-expanded", "true")

    // リンクの子要素を押した場合も、リンクを押したとみなして閉じる
    await userEvent.click(canvas.getByText("link"))
    await expect(buttonElement).toHaveAttribute("aria-expanded", "false")
    await expect(canvas.getByText("link")).not.toBeVisible()
  },
}
