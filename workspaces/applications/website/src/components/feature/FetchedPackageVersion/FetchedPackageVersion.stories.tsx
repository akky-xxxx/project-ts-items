import { mocked } from "storybook/test"

import { SuspenseDecorator } from "../../../tests/SuspenseDecorator/SuspenseDecorator.tsx"
import { getPackageVersion } from "../../../utilities/getPackageVersion/getPackageVersion.ts"
import { FetchedPackageVersion } from "./FetchedPackageVersion.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: FetchedPackageVersion,
  decorators: [SuspenseDecorator],

  argTypes: {
    packageName: { description: "バージョンを取得するパッケージ名(@ts-items/ を除く)" },
  },
  args: {
    packageName: "oxlint-config",
  },
} satisfies Meta<typeof FetchedPackageVersion>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  beforeEach: () => {
    mocked(getPackageVersion).mockResolvedValue("1.2.3")
  },
}
