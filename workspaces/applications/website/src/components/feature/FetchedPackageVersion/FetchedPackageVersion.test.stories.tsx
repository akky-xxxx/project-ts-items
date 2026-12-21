import { expect, within } from "storybook/test"

import { getPackageVersion } from "../../../utilities/getPackageVersion/getPackageVersion.ts"
import meta, { Default } from "./FetchedPackageVersion.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const testMeta = {
  ...meta,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

export const TestForVersion: Story = {
  ...Default,
  play: async (context) => {
    const canvas = within(context.canvasElement)
    await expect(await canvas.findByText("1.2.3")).toBeInTheDocument()
    await expect(getPackageVersion).toHaveBeenCalledWith("oxlint-config")
  },
}

/** 既定のモックはパッケージごとに異なる版を返すため、指定したパッケージの版を表示することを検証できる */
export const TestForVersionOfEachPackage: Story = {
  args: { packageName: "react-types" },
  play: async (context) => {
    const canvas = within(context.canvasElement)
    await expect(await canvas.findByText("3.0.0")).toBeInTheDocument()
    await expect(getPackageVersion).toHaveBeenCalledWith("react-types")
  },
}
