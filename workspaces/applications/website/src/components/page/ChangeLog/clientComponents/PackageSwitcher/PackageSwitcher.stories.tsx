import { PackageSwitcher } from "./PackageSwitcher.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: PackageSwitcher,
} satisfies Meta<typeof PackageSwitcher>

export default meta

type Story = StoryObj<typeof PackageSwitcher>

export const Default: Story = {}

export const OxlintSelected: Story = {
  args: {
    selectedPackageName: "oxlint-config",
  },
}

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
