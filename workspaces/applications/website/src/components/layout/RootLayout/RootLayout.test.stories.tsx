import { expect, within } from "storybook/test"

import { EN_LOCALE_FOR_STORYBOOK } from "../../../tests/EN_LOCALE_FOR_STORYBOOK/EN_LOCALE_FOR_STORYBOOK.ts"
import { JA_LOCALE_FOR_STORYBOOK } from "../../../tests/JA_LOCALE_FOR_STORYBOOK/JA_LOCALE_FOR_STORYBOOK.ts"
import { mergeStoryPresetsForStorybook } from "../../../tests/mergeStoryPresetsForStorybook/mergeStoryPresetsForStorybook.ts"
import { SMALL_VIEWPORT_FOR_STORYBOOK } from "../../../tests/SMALL_VIEWPORT_FOR_STORYBOOK/SMALL_VIEWPORT_FOR_STORYBOOK.ts"
import meta from "./RootLayout.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const testMeta = {
  ...meta,
  ...EN_LOCALE_FOR_STORYBOOK,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

export const TestForLandmarks: Story = {
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const headerElement = within(canvas.getByRole("banner"))
    await expect(headerElement.getByText("{headerInnerElement}")).toBeInTheDocument()
    await expect(canvas.getByText("{children0}")).toBeInTheDocument()
    await expect(canvas.queryByRole("main")).not.toBeInTheDocument()
  },
}

export const TestForFooter: Story = {
  play: async (context) => {
    const { canvasElement } = context
    const footerElement = within(canvasElement).getByRole("contentinfo")
    const footer = within(footerElement)
    await expect(footer.getByText(/MIT License/u)).toBeInTheDocument()

    await expect(footer.getByRole("link", { name: "GitHub (opens in a new tab)" })).toMatchObject({
      href: "https://github.com/akky-xxxx/project-ts-items",
      rel: "noopener noreferrer",
      target: "_blank",
    })
    await expect(footer.getByRole("link", { name: "npm (opens in a new tab)" })).toMatchObject({
      href: "https://www.npmjs.com/org/ts-items",
      rel: "noopener noreferrer",
      target: "_blank",
    })
  },
}

export const TestForJaFooterLinks: Story = {
  ...JA_LOCALE_FOR_STORYBOOK,
  play: async (context) => {
    const { canvasElement } = context
    const footer = within(within(canvasElement).getByRole("contentinfo"))
    await expect(
      footer.getByRole("link", { name: "GitHub (新しいタブで開く)" }),
    ).toBeInTheDocument()
    await expect(footer.getByRole("link", { name: "npm (新しいタブで開く)" })).toBeInTheDocument()
  },
}

/**
 * small では、コンテンツの左右の余白(--contents-max-width)を 16px にすることを検証する
 */
export const TestForContentsSideSpaceOnSmall: Story = {
  ...mergeStoryPresetsForStorybook(EN_LOCALE_FOR_STORYBOOK, SMALL_VIEWPORT_FOR_STORYBOOK),
  play: async (context) => {
    const { canvasElement } = context
    const footerElement = within(canvasElement).getByRole("contentinfo")
    const footerInnerElement = footerElement.firstElementChild
    if (footerInnerElement === null) {
      throw new Error("footer の内側の要素が見つからない")
    }
    const footerRect = footerElement.getBoundingClientRect()
    const footerInnerRect = footerInnerElement.getBoundingClientRect()
    await expect(footerInnerRect.left - footerRect.left).toBe(16)
    await expect(footerRect.right - footerInnerRect.right).toBe(16)
  },
}
