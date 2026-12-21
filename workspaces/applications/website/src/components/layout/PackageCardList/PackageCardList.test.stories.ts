import { expect, within } from "storybook/test"

import meta, { DoubleLane, SingleLane } from "./PackageCardList.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const testMeta = {
  ...meta,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

const getLineClamp = (element: HTMLElement) =>
  getComputedStyle(element).getPropertyValue("-webkit-line-clamp")

export const TestForListItems: Story = {
  ...SingleLane,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const listElement = canvas.getByRole("list")
    await expect(within(listElement).getAllByRole("listitem")).toHaveLength(2)
  },
}

export const TestForSingleLaneDescriptionNotClamped: Story = {
  ...SingleLane,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const lineClamps = canvas.getAllByText("{descriptionNode}").map(getLineClamp)
    await expect(lineClamps).toEqual(["none", "none"])
  },
}

export const TestForDoubleLaneDescriptionClamped: Story = {
  ...DoubleLane,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const lineClamps = canvas.getAllByText("{descriptionNode}").map(getLineClamp)
    await expect(lineClamps).toEqual(["2", "2"])
  },
}

/** 既定のモック(getPackageVersion の __mocks__)は、oxfmt-config に 1.0.0、oxlint-config に 2.0.0 を返す */
export const TestForVersions: Story = {
  ...SingleLane,
  play: async (context) => {
    const { canvasElement } = context
    const listItemElements = within(canvasElement).getAllByRole("listitem")
    const headingTexts = listItemElements.map(
      (listItemElement) => within(listItemElement).getByRole("heading").textContent,
    )
    const versionTexts = await Promise.all(
      listItemElements.map(async (listItemElement) => {
        const versionElement = await within(listItemElement).findByText(/^\d+\.\d+\.\d+$/u)
        return versionElement.textContent
      }),
    )
    await expect(headingTexts).toStrictEqual([
      "{P1}@ts-items/oxfmt-config",
      "{P2}@ts-items/oxlint-config",
    ])
    await expect(versionTexts).toStrictEqual(["1.0.0", "2.0.0"])
  },
}
