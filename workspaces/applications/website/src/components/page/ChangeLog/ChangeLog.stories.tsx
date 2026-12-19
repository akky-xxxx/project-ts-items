import { EN_LOCALE_FOR_STORYBOOK } from "../../../tests/EN_LOCALE_FOR_STORYBOOK/EN_LOCALE_FOR_STORYBOOK.ts"
import { JA_LOCALE_FOR_STORYBOOK } from "../../../tests/JA_LOCALE_FOR_STORYBOOK/JA_LOCALE_FOR_STORYBOOK.ts"
import { ChangeLog } from "./ChangeLog.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: ChangeLog,

  argTypes: {
    logData: {
      description:
        "表示するログとページ送りのリンク先。undefined または logs が空の場合は見つからなかった旨を表示する",
    },
    logType: { description: "選択中のログの種類(未指定の場合は commits)" },
    packageName: { description: "選択中のパッケージ名(未指定の場合は oxlint-config)" },
    page: { description: "現在のページ番号" },
  },
  args: {
    logData: {
      logs: [
        {
          date: "2026-01-03T00:00:00Z",
          displayText: "feat(oxlint-config): add rule",
          href: "https://example.com/1",
        },
        {
          date: "2026-01-02T00:00:00Z",
          displayText: "fix(oxfmt-config): fix option",
          href: "https://example.com/2",
        },
        {
          date: "2026-01-01T00:00:00Z",
          displayText: "docs(react-types): update readme",
          href: "https://example.com/3",
        },
      ],
      relations: {
        first: "1",
        last: "5",
        next: "3",
        prev: "1",
      },
    },
    logType: "commits",
    packageName: "oxlint-config",
    page: 2,
  },
} satisfies Meta<typeof ChangeLog>

export default meta

type Story = StoryObj<typeof meta>

export const FoundEn: Story = {
  ...EN_LOCALE_FOR_STORYBOOK,
}

export const FoundJa: Story = {
  ...JA_LOCALE_FOR_STORYBOOK,
}

export const NotFound: Story = {
  args: {
    logData: {
      logs: [],
      relations: {},
    },
  },
}
