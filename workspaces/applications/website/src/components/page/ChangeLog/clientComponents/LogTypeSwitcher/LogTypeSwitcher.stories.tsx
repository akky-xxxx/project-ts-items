import { EN_LOCALE_FOR_STORYBOOK } from "../../../../../tests/EN_LOCALE_FOR_STORYBOOK/EN_LOCALE_FOR_STORYBOOK.ts"
import { JA_LOCALE_FOR_STORYBOOK } from "../../../../../tests/JA_LOCALE_FOR_STORYBOOK/JA_LOCALE_FOR_STORYBOOK.ts"
import { LogTypeSwitcher } from "./LogTypeSwitcher.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: LogTypeSwitcher,

  argTypes: {
    selectedLogType: { description: "選択中のログの種類(未指定の場合は commits)" },
  },
  args: {
    selectedLogType: "commits",
  },
  ...EN_LOCALE_FOR_STORYBOOK,
} satisfies Meta<typeof LogTypeSwitcher>

export default meta

type Story = StoryObj<typeof meta>

export const CommitsSelected: Story = {}

export const ReleasesSelected: Story = {
  args: {
    selectedLogType: "releases",
  },
}

export const Ja: Story = {
  ...JA_LOCALE_FOR_STORYBOOK,
}
