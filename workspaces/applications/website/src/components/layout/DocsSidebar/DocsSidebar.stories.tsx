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
    packageName: { description: "バージョンを表示するパッケージ名(@ts-items/ を除く)" },
    packagesSelectorElement: { control: false, description: "パッケージの切り替え UI" },
  },
  args: {
    docsNavigationUlElement: <DummyForStorybook label="docsNavigationUlElement" />,
    npmHref: "https://example.com",
    packageName: "oxlint-config",
    packagesSelectorElement: <DummyForStorybook label="packagesSelectorElement" />,
  },
} satisfies Meta<typeof DocsSidebar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Small: Story = { ...SMALL_VIEWPORT_FOR_STORYBOOK }
