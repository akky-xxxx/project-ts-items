import { expect, userEvent, within } from "storybook/test"

import { EN_LOCALE_FOR_STORYBOOK } from "../../../tests/EN_LOCALE_FOR_STORYBOOK/EN_LOCALE_FOR_STORYBOOK.ts"
import { JA_LOCALE_FOR_STORYBOOK } from "../../../tests/JA_LOCALE_FOR_STORYBOOK/JA_LOCALE_FOR_STORYBOOK.ts"
import { mergeStoryPresetsForStorybook } from "../../../tests/mergeStoryPresetsForStorybook/mergeStoryPresetsForStorybook.ts"
import { SMALL_VIEWPORT_FOR_STORYBOOK } from "../../../tests/SMALL_VIEWPORT_FOR_STORYBOOK/SMALL_VIEWPORT_FOR_STORYBOOK.ts"
import meta from "./DocsSidebar.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const testMeta = {
  ...meta,
  ...EN_LOCALE_FOR_STORYBOOK,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

export const TestForNavigation: Story = {
  play: async (context) => {
    const { canvasElement } = context
    const navigationElement = within(canvasElement).getByRole("navigation", {
      name: "Documentation",
    })
    await expect(
      within(navigationElement).getByText("{docsNavigationUlElement}"),
    ).toBeInTheDocument()
  },
}

export const TestForExternalLinks: Story = {
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("link", { name: "GitHub (opens in a new tab)" })).toMatchObject({
      href: "https://github.com/akky-xxxx/project-ts-items",
      rel: "noopener noreferrer",
      target: "_blank",
    })
    await expect(canvas.getByRole("link", { name: "npm (opens in a new tab)" })).toMatchObject({
      href: "https://example.com/",
      rel: "noopener noreferrer",
      target: "_blank",
    })
  },
}

export const TestForJaTexts: Story = {
  ...JA_LOCALE_FOR_STORYBOOK,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("navigation", { name: "ドキュメント" })).toBeInTheDocument()
    await expect(
      canvas.getByRole("link", { name: "GitHub (新しいタブで開く)" }),
    ).toBeInTheDocument()
    await expect(canvas.getByRole("link", { name: "npm (新しいタブで開く)" })).toBeInTheDocument()
  },
}

/**
 * small では「Menu」のボタンで開閉し、初期状態では中身を隠すことを検証する
 */
export const TestForCollapsibleOnSmall: Story = {
  ...mergeStoryPresetsForStorybook(EN_LOCALE_FOR_STORYBOOK, SMALL_VIEWPORT_FOR_STORYBOOK),
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const buttonElement = canvas.getByRole("button", { name: "Menu" })
    await expect(
      canvas.queryByRole("navigation", { name: "Documentation" }),
    ).not.toBeInTheDocument()

    await userEvent.click(buttonElement)
    await expect(buttonElement).toHaveAttribute("aria-expanded", "true")
    await expect(canvas.getByRole("navigation", { name: "Documentation" })).toBeVisible()
  },
}

export const TestForJaMenuOnSmall: Story = {
  ...mergeStoryPresetsForStorybook(JA_LOCALE_FOR_STORYBOOK, SMALL_VIEWPORT_FOR_STORYBOOK),
  play: async (context) => {
    const { canvasElement } = context
    await expect(within(canvasElement).getByRole("button", { name: "メニュー" })).toBeVisible()
  },
}

export const TestForNoMenuButtonOnLarge: Story = {
  play: async (context) => {
    const { canvasElement } = context
    await expect(within(canvasElement).queryByRole("button")).not.toBeInTheDocument()
  },
}

/**
 * small では、フッターと重複する外部リンクを、Menu を開いても表示しないことを検証する
 */
export const TestForNoExternalLinksOnSmall: Story = {
  ...mergeStoryPresetsForStorybook(EN_LOCALE_FOR_STORYBOOK, SMALL_VIEWPORT_FOR_STORYBOOK),
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole("button", { name: "Menu" }))
    await expect(canvas.getByRole("navigation", { name: "Documentation" })).toBeVisible()
    await expect(
      canvas.getByRole("link", { hidden: true, name: "GitHub (opens in a new tab)" }),
    ).not.toBeVisible()
    await expect(
      canvas.getByRole("link", { hidden: true, name: "npm (opens in a new tab)" }),
    ).not.toBeVisible()
  },
}
