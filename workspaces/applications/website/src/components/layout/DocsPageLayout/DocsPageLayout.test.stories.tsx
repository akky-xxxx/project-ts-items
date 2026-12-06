import { expect, userEvent, within } from "storybook/test"

import { EN_LOCALE_FOR_STORYBOOK } from "../../../tests/EN_LOCALE_FOR_STORYBOOK/EN_LOCALE_FOR_STORYBOOK.ts"
import { LARGE_VIEWPORT_FOR_STORYBOOK } from "../../../tests/LARGE_VIEWPORT_FOR_STORYBOOK/LARGE_VIEWPORT_FOR_STORYBOOK.ts"
import { MEDIUM_VIEWPORT_FOR_STORYBOOK } from "../../../tests/MEDIUM_VIEWPORT_FOR_STORYBOOK/MEDIUM_VIEWPORT_FOR_STORYBOOK.ts"
import { mergeStoryPresetsForStorybook } from "../../../tests/mergeStoryPresetsForStorybook/mergeStoryPresetsForStorybook.ts"
import { SMALL_VIEWPORT_FOR_STORYBOOK } from "../../../tests/SMALL_VIEWPORT_FOR_STORYBOOK/SMALL_VIEWPORT_FOR_STORYBOOK.ts"
import meta from "./DocsPageLayout.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const testMeta = {
  ...meta,
  ...EN_LOCALE_FOR_STORYBOOK,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

/**
 * children は main のランドマークの中に、tocElement は main の外に描画されることを検証する
 */
export const TestForLandmarks: Story = {
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const mainElement = canvas.getByRole("main")
    await expect(within(mainElement).getByText("{children0}")).toBeInTheDocument()
    await expect(within(mainElement).queryByRole("navigation")).not.toBeInTheDocument()
    // 内部でスクロールする main は、キーボードでスクロールできるようフォーカスを受け取れる
    mainElement.focus()
    await expect(mainElement).toHaveFocus()

    const tocNavigationElement = canvas.getByRole("navigation", { name: "{tocLabelText}" })
    await expect(tocNavigationElement).toHaveTextContent("{tocElement0}")
  },
}

const expectMainSidePadding = async (canvasElement: HTMLElement, padding: string) => {
  const { paddingLeft, paddingRight } = getComputedStyle(within(canvasElement).getByRole("main"))
  await expect({ paddingLeft, paddingRight }).toStrictEqual({
    paddingLeft: padding,
    paddingRight: padding,
  })
}

export const TestForMainSidePaddingOnLarge: Story = {
  ...mergeStoryPresetsForStorybook(EN_LOCALE_FOR_STORYBOOK, LARGE_VIEWPORT_FOR_STORYBOOK),
  play: async (context) => {
    await expectMainSidePadding(context.canvasElement, "64px")
  },
}

export const TestForMainSidePaddingOnMedium: Story = {
  ...mergeStoryPresetsForStorybook(EN_LOCALE_FOR_STORYBOOK, MEDIUM_VIEWPORT_FOR_STORYBOOK),
  play: async (context) => {
    await expectMainSidePadding(context.canvasElement, "32px")
  },
}

export const TestForMainSidePaddingOnSmall: Story = {
  ...mergeStoryPresetsForStorybook(EN_LOCALE_FOR_STORYBOOK, SMALL_VIEWPORT_FOR_STORYBOOK),
  play: async (context) => {
    await expectMainSidePadding(context.canvasElement, "16px")
  },
}

/**
 * medium 以下では目次を本文の上に表示するため、フォーカスは目次から本文へ進むことを検証する
 */
export const TestForTocBeforeMainInFocusOrder: Story = {
  args: {
    tocElement: (
      <nav aria-label="{tocLabelText}">
        <a href="#dummy-anchor">tocLink</a>
      </nav>
    ),
  },
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    canvas.getByRole("link", { name: "tocLink" }).focus()
    await userEvent.tab()
    await expect(canvas.getByRole("main")).toHaveFocus()
  },
}
