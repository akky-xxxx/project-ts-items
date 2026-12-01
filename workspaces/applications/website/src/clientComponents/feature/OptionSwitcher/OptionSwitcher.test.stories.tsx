import { expect, userEvent, waitFor, within } from "storybook/test"

import { fixLightThemeForStorybook } from "../../../tests/fixLightThemeForStorybook/fixLightThemeForStorybook.ts"
import { getUserEventForStorybook } from "../../../tests/getUserEventForStorybook/getUserEventForStorybook.ts"
import { MEDIUM_VIEWPORT_FOR_STORYBOOK } from "../../../tests/MEDIUM_VIEWPORT_FOR_STORYBOOK/MEDIUM_VIEWPORT_FOR_STORYBOOK.ts"
import { SMALL_VIEWPORT_FOR_STORYBOOK } from "../../../tests/SMALL_VIEWPORT_FOR_STORYBOOK/SMALL_VIEWPORT_FOR_STORYBOOK.ts"
import meta, { Sp } from "./OptionSwitcher.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const testMeta = {
  ...meta,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

export const TestForSelection: Story = {
  play: async (context) => {
    const { args, canvasElement } = context
    const canvas = within(canvasElement)
    const item3Element = canvas.getByRole("radio", { name: "item3" })
    const item4Element = canvas.getByRole("radio", { name: "item4" })
    await expect(item3Element).toBeChecked()
    await expect(item3Element.closest("label")?.querySelector("svg")).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll("svg")).toHaveLength(1)

    await userEvent.click(canvas.getByText("item4"))
    await expect(args.handleChange).toHaveBeenCalledWith("3")
    await waitFor(async () => {
      await expect(item4Element).toBeChecked()
    })
    await expect(item3Element).not.toBeChecked()
    await expect(item4Element.closest("label")?.querySelector("svg")).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll("svg")).toHaveLength(1)
  },
}

/** 項目の label 要素(背景色・outline は label に付く) */
const getLabelElement = (canvasElement: HTMLElement, name: string) => {
  const labelElement = within(canvasElement).getByRole("radio", { name }).closest("label")
  if (labelElement === null) {
    throw new TypeError("label element not found")
  }

  return labelElement
}

export const TestForUncheckedItemHoverStyle: Story = {
  beforeEach: fixLightThemeForStorybook,
  play: async (context) => {
    const { canvasElement } = context
    const browserUserEvent = await getUserEventForStorybook()
    const labelElement = getLabelElement(canvasElement, "item1")
    await waitFor(async () => {
      await expect(labelElement).toHaveStyle({ backgroundColor: "rgb(255, 255, 255)" })
    })

    await browserUserEvent.hover(labelElement)
    await waitFor(async () => {
      await expect(labelElement).toHaveStyle({ backgroundColor: "rgb(240, 245, 242)" })
    })
    await browserUserEvent.unhover(labelElement)
  },
}

export const TestForCheckedItemHoverStyle: Story = {
  beforeEach: fixLightThemeForStorybook,
  play: async (context) => {
    const { canvasElement } = context
    const browserUserEvent = await getUserEventForStorybook()
    const labelElement = getLabelElement(canvasElement, "item3")
    await waitFor(async () => {
      await expect(labelElement).toHaveStyle({ backgroundColor: "rgb(237, 245, 241)" })
    })

    await browserUserEvent.hover(labelElement)
    await expect(labelElement.matches(":hover")).toBe(true)
    // 色が変わる場合は transition が始まるため、実行中の transition が無いことで変化が無いことを確かめる
    await expect(labelElement.getAnimations()).toHaveLength(0)
    await expect(labelElement).toHaveStyle({ backgroundColor: "rgb(237, 245, 241)" })
    await browserUserEvent.unhover(labelElement)
  },
}

export const TestForCheckedItemFocusVisibleStyle: Story = {
  beforeEach: fixLightThemeForStorybook,
  play: async (context) => {
    const { canvasElement } = context
    const browserUserEvent = await getUserEventForStorybook()
    const radioElement = within(canvasElement).getByRole("radio", { name: "item3" })
    const labelElement = getLabelElement(canvasElement, "item3")
    // 選択中の項目は autoFocus されるため、見出しをクリックして focus を外し、Tab の起点を項目の前に置く
    await browserUserEvent.click(within(canvasElement).getByText("{OptionSwitcher}"))
    await expect(radioElement).not.toHaveFocus()
    await waitFor(async () => {
      await expect(labelElement).toHaveStyle({ outlineStyle: "none" })
    })

    await browserUserEvent.tab()
    await expect(radioElement).toHaveFocus()
    await expect(labelElement).toHaveStyle({ backgroundColor: "rgb(237, 245, 241)" })
  },
}

/** SP 幅でも、キーボードで focus した項目には選択中の背景とは別にフォーカス枠が付く */
export const TestForSpFocusVisibleStyle: Story = {
  ...Sp,
  beforeEach: fixLightThemeForStorybook,
  play: async (context) => {
    const { canvasElement } = context
    const browserUserEvent = await getUserEventForStorybook()
    const radioElement = within(canvasElement).getByRole("radio", { name: "item3" })
    const labelElement = getLabelElement(canvasElement, "item3")
    // 選択中の項目は autoFocus されるため、見出しをクリックして focus を外し、Tab の起点を項目の前に置く
    await browserUserEvent.click(within(canvasElement).getByText("{OptionSwitcher}"))
    await expect(radioElement).not.toHaveFocus()
    await waitFor(async () => {
      await expect(labelElement).toHaveStyle({ outlineStyle: "none" })
    })

    await browserUserEvent.tab()
    await expect(radioElement).toHaveFocus()
    await expect(labelElement).toHaveStyle({ backgroundColor: "rgb(236, 245, 241)" })
  },
}

/** SP 幅では、選択中の項目だけ背景色が付き、未選択の項目は背景が透明になる */
export const TestForSpCheckedItemStyle: Story = {
  ...Sp,
  beforeEach: fixLightThemeForStorybook,
  play: async (context) => {
    const { canvasElement } = context
    await waitFor(async () => {
      await expect(getLabelElement(canvasElement, "item3")).toHaveStyle({
        backgroundColor: "rgb(236, 245, 241)",
      })
    })
    await expect(getLabelElement(canvasElement, "item1")).toHaveStyle({
      backgroundColor: "rgba(0, 0, 0, 0)",
    })
  },
}

/** 各項目の位置から、左端と上端の種類数を返す */
const getItemPositionCounts = (canvasElement: HTMLElement) => {
  const rects = within(canvasElement)
    .getAllByRole("listitem")
    .map((element) => element.getBoundingClientRect())

  return {
    leftCount: new Set(rects.map((rect) => rect.left)).size,
    topCount: new Set(rects.map((rect) => rect.top)).size,
  }
}

/** small では、既定で項目を横に並べる */
export const TestForRowOnSmall: Story = {
  ...SMALL_VIEWPORT_FOR_STORYBOOK,
  play: async (context) => {
    // 横に並んでいれば、上端はすべて揃い、左端はすべて異なる
    await expect(getItemPositionCounts(context.canvasElement)).toStrictEqual({
      leftCount: 5,
      topCount: 1,
    })
  },
}

/** small で isStackedOnSmall を指定すると、項目を縦に並べる */
export const TestForStackedOnSmall: Story = {
  ...SMALL_VIEWPORT_FOR_STORYBOOK,
  args: { isStackedOnSmall: true },
  play: async (context) => {
    // 縦に並んでいれば、左端はすべて揃い、上端はすべて異なる
    await expect(getItemPositionCounts(context.canvasElement)).toStrictEqual({
      leftCount: 1,
      topCount: 5,
    })
  },
}

/** ルートの文字サイズを既定(10px)の2倍の 20px にし、story の終了後に元に戻す */
const doubleRootFontSize = () => {
  const { style } = document.documentElement
  const previousFontSize = style.fontSize
  style.fontSize = "20px"

  return () => {
    style.fontSize = previousFontSize
  }
}

/** 選択中の項目(item3)のチェックアイコン */
const getCheckedIconElement = (canvasElement: HTMLElement) => {
  const iconElement = getLabelElement(canvasElement, "item3").querySelector("svg")
  if (iconElement === null) {
    throw new TypeError("checked icon not found")
  }

  return iconElement
}

/** medium では、チェックアイコンと、アイコンを置く枠の幅が文字サイズに合わせて大きくなる */
export const TestForCheckedIconSizeOnMedium: Story = {
  ...MEDIUM_VIEWPORT_FOR_STORYBOOK,
  beforeEach: doubleRootFontSize,
  play: async (context) => {
    const iconElement = getCheckedIconElement(context.canvasElement)
    const { height, width } = iconElement.getBoundingClientRect()
    await expect({ height, width }).toStrictEqual({ height: 16, width: 22 })
    await expect(iconElement.parentElement?.getBoundingClientRect().width).toBe(22)
  },
}
