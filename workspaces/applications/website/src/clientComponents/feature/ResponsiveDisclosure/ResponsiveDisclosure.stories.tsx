import { DummyForStorybook } from "../../../tests/DummyForStorybook/DummyForStorybook.tsx"
import { LARGE_VIEWPORT_FOR_STORYBOOK } from "../../../tests/LARGE_VIEWPORT_FOR_STORYBOOK/LARGE_VIEWPORT_FOR_STORYBOOK.ts"
import { MEDIUM_VIEWPORT_FOR_STORYBOOK } from "../../../tests/MEDIUM_VIEWPORT_FOR_STORYBOOK/MEDIUM_VIEWPORT_FOR_STORYBOOK.ts"
import { SMALL_VIEWPORT_FOR_STORYBOOK } from "../../../tests/SMALL_VIEWPORT_FOR_STORYBOOK/SMALL_VIEWPORT_FOR_STORYBOOK.ts"
import { ResponsiveDisclosure } from "./ResponsiveDisclosure.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: ResponsiveDisclosure,

  argTypes: {
    collapsibleOn: { description: "折りたたむブレイクポイント" },
    label: { description: "開閉ボタンの文言" },
  },
  args: {
    children: <DummyForStorybook label="children" />,
    collapsibleOn: "small",
    label: "Menu",
  },
} satisfies Meta<typeof ResponsiveDisclosure>

export default meta

type Story = StoryObj<typeof meta>

export const SmallOnSmall: Story = { ...SMALL_VIEWPORT_FOR_STORYBOOK }
export const SmallOnMedium: Story = { ...MEDIUM_VIEWPORT_FOR_STORYBOOK }
export const SmallAndMediumOnMedium: Story = {
  ...MEDIUM_VIEWPORT_FOR_STORYBOOK,
  args: { collapsibleOn: "smallAndMedium" },
}
export const SmallAndMediumOnLarge: Story = {
  ...LARGE_VIEWPORT_FOR_STORYBOOK,
  args: { collapsibleOn: "smallAndMedium" },
}
