import { LogTypeSwitcher } from "./LogTypeSwitcher.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: LogTypeSwitcher,
} satisfies Meta<typeof LogTypeSwitcher>

export default meta

type Story = StoryObj<typeof meta>

export const CommitsSelected: Story = {
  args: {
    selectedLogType: "commits",
  },
}

export const ReleasesSelected: Story = {
  args: {
    selectedLogType: "releases",
  },
}
