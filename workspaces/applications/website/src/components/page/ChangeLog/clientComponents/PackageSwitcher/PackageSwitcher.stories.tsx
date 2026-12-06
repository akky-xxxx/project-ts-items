import { EN_LOCALE_FOR_STORYBOOK } from "../../../../../tests/EN_LOCALE_FOR_STORYBOOK/EN_LOCALE_FOR_STORYBOOK.ts"
import { JA_LOCALE_FOR_STORYBOOK } from "../../../../../tests/JA_LOCALE_FOR_STORYBOOK/JA_LOCALE_FOR_STORYBOOK.ts"
import { PackageSwitcher } from "./PackageSwitcher.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: PackageSwitcher,

  argTypes: {
    selectedPackageName: { description: "選択中のパッケージ名(未指定の場合は oxlint-config)" },
  },
  args: {
    selectedPackageName: "oxlint-config",
  },
  ...EN_LOCALE_FOR_STORYBOOK,
} satisfies Meta<typeof PackageSwitcher>

export default meta

type Story = StoryObj<typeof PackageSwitcher>

export const OxlintSelected: Story = {}

export const OxfmtSelected: Story = {
  args: {
    selectedPackageName: "oxfmt-config",
  },
}

export const ReactTypesSelected: Story = {
  args: {
    selectedPackageName: "react-types",
  },
}

export const Ja: Story = {
  ...JA_LOCALE_FOR_STORYBOOK,
}
