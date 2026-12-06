import { DummyForStorybook } from "../../../tests/DummyForStorybook/DummyForStorybook.tsx"
import { SMALL_VIEWPORT_FOR_STORYBOOK } from "../../../tests/SMALL_VIEWPORT_FOR_STORYBOOK/SMALL_VIEWPORT_FOR_STORYBOOK.ts"
import { DocsSidebar } from "./DocsSidebar.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: DocsSidebar,

  argTypes: {
    docsNavigationUlElement: {
      control: false,
      description: "ナビゲーション内に表示する、ドキュメントのリンク一覧",
    },
    npmHref: { description: "npm のパッケージページの URL" },
    packagesSelectorElement: { control: false, description: "パッケージの切り替え UI" },
    versionText: { description: "表示するパッケージのバージョン" },
  },
  args: {
    docsNavigationUlElement: <DummyForStorybook label="docsNavigationUlElement" />,
    npmHref: "https://example.com",
    packagesSelectorElement: <DummyForStorybook label="packagesSelectorElement" />,
    versionText: "1.0.0",
  },
} satisfies Meta<typeof DocsSidebar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Small: Story = { ...SMALL_VIEWPORT_FOR_STORYBOOK }
