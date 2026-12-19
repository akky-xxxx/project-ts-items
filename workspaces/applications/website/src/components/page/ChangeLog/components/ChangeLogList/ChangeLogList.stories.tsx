import { EN_LOCALE_FOR_STORYBOOK } from "../../../../../tests/EN_LOCALE_FOR_STORYBOOK/EN_LOCALE_FOR_STORYBOOK.ts"
import { JA_LOCALE_FOR_STORYBOOK } from "../../../../../tests/JA_LOCALE_FOR_STORYBOOK/JA_LOCALE_FOR_STORYBOOK.ts"
import { SMALL_VIEWPORT_FOR_STORYBOOK } from "../../../../../tests/SMALL_VIEWPORT_FOR_STORYBOOK/SMALL_VIEWPORT_FOR_STORYBOOK.ts"
import { ChangeLogList } from "./ChangeLogList.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: ChangeLogList,

  argTypes: {
    logData: {
      description: "表示するログ。date が undefined の項目は日付を表示しない",
    },
  },
  args: {
    logData: {
      // 実行環境のタイムゾーンで日付がずれないよう、正午(UTC)にする
      logs: [
        {
          date: "2026-01-03T12:00:00Z",
          displayText: "feat(oxlint-config): add rule",
          href: "https://example.com/1",
        },
        {
          date: "2026-01-02T12:00:00Z",
          displayText: "fix(oxfmt-config): fix option",
          href: "https://example.com/2",
        },
        {
          date: "2026-01-01T12:00:00Z",
          displayText: "docs(react-types): update readme",
          href: "https://example.com/3",
        },
      ],
      relations: {},
    },
  },
} satisfies Meta<typeof ChangeLogList>

export default meta

type Story = StoryObj<typeof meta>

export const En: Story = {
  ...EN_LOCALE_FOR_STORYBOOK,
}

export const Ja: Story = {
  ...JA_LOCALE_FOR_STORYBOOK,
}

export const WithoutDate: Story = {
  args: {
    logData: {
      logs: [
        {
          date: undefined,
          displayText: "oxlint-config-v1.1.0",
          href: "https://example.com/1",
        },
        {
          date: undefined,
          displayText: "oxlint-config-v1.0.0",
          href: "https://example.com/2",
        },
      ],
      relations: {},
    },
  },
}

export const Small: Story = {
  ...SMALL_VIEWPORT_FOR_STORYBOOK,
}
