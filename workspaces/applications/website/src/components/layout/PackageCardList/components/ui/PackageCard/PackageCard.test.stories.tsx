import { expect, mocked, waitFor, within } from "storybook/test"

import { fixLightThemeForStorybook } from "../../../../../../tests/fixLightThemeForStorybook/fixLightThemeForStorybook.ts"
import { getUserEventForStorybook } from "../../../../../../tests/getUserEventForStorybook/getUserEventForStorybook.ts"
import { getPackageVersion } from "../../../../../../utilities/getPackageVersion/getPackageVersion.ts"
import meta, { En } from "./PackageCard.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import skeletonStyles from "../../../../../ui/Skeleton/skeleton.module.css"

const testMeta = {
  ...meta,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

// 実際のロゴは alt="" の装飾画像でアクセシブルネームに含まれないため、同じく名前に含まれないダミーで検証する
const decorativeLogoArgs = {
  packageLogoNode: <span aria-hidden="true">{"{P}"}</span>,
}

export const TestForLink: Story = {
  ...En,
  args: decorativeLogoArgs,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const linkElement = canvas.getByRole("link", { name: "@ts-items/oxlint-config" })
    await expect(linkElement).toHaveAttribute("href", "/en/packages/oxlint-config/")
  },
}

export const TestForHeading: Story = {
  ...En,
  args: decorativeLogoArgs,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const headingElement = canvas.getByRole("heading", {
      level: 2,
      name: "@ts-items/oxlint-config",
    })
    await expect(headingElement).toBeInTheDocument()
  },
}

export const TestForVersion: Story = {
  ...En,
  beforeEach: () => {
    mocked(getPackageVersion).mockResolvedValue("1.2.3")
  },
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(await canvas.findByText("1.2.3")).toBeInTheDocument()
    await expect(getPackageVersion).toHaveBeenCalledWith("oxlint-config")
  },
}

// 取得中の状態を作るため、getPackageVersion の解決を保留し、play から解決する
const pendingVersion: { resolve?: (version: string) => void } = {}

export const TestForLoading: Story = {
  ...En,
  args: decorativeLogoArgs,
  beforeEach: () => {
    const { promise, resolve } = Promise.withResolvers<string>()
    pendingVersion.resolve = resolve
    mocked(getPackageVersion).mockReturnValue(promise)
  },
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole("heading", { name: "@ts-items/oxlint-config" }),
    ).toBeInTheDocument()
    await expect(canvasElement.querySelector(`.${skeletonStyles.root}`)).not.toBeNull()
    await expect(canvas.queryByText("1.2.3")).not.toBeInTheDocument()

    pendingVersion.resolve?.("1.2.3")
    await expect(await canvas.findByText("1.2.3")).toBeInTheDocument()
    await expect(canvasElement.querySelector(`.${skeletonStyles.root}`)).toBeNull()
  },
}

export const TestForLinkTextHidden: Story = {
  ...En,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(canvas.getByText("Documents >")).toHaveAttribute("aria-hidden", "true")
  },
}

export const TestForDescriptionParagraph: Story = {
  ...En,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(canvas.getByText(/First line/u).closest("p")).not.toBeNull()
  },
}

/** カードのルート要素(decorator は DOM を追加しないため、canvas の最初の子要素になる) */
const getCardElement = (canvasElement: HTMLElement) => {
  const cardElement = canvasElement.firstElementChild
  if (!(cardElement instanceof HTMLElement)) {
    throw new TypeError("card element not found")
  }

  return cardElement
}

export const TestForHoverStyle: Story = {
  ...En,
  beforeEach: fixLightThemeForStorybook,
  play: async (context) => {
    const { canvasElement } = context
    const userEvent = await getUserEventForStorybook()
    const cardElement = getCardElement(canvasElement)
    await waitFor(async () => {
      await expect(cardElement).toHaveStyle({ backgroundColor: "rgb(255, 255, 255)" })
    })

    await userEvent.hover(cardElement)
    await waitFor(async () => {
      await expect(cardElement).toHaveStyle({ backgroundColor: "rgb(240, 245, 242)" })
    })
    await userEvent.unhover(cardElement)
  },
}

export const TestForFocusVisibleStyle: Story = {
  ...En,
  beforeEach: fixLightThemeForStorybook,
  play: async (context) => {
    const { canvasElement } = context
    const userEvent = await getUserEventForStorybook()
    const cardElement = getCardElement(canvasElement)
    await waitFor(async () => {
      await expect(cardElement).toHaveStyle({ backgroundColor: "rgb(255, 255, 255)" })
    })

    await userEvent.tab()
    await expect(within(canvasElement).getByRole("link")).toHaveFocus()
    await waitFor(async () => {
      await expect(cardElement).toHaveStyle({ backgroundColor: "rgb(240, 245, 242)" })
    })
  },
}
