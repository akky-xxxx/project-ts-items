import { ChangeLog } from "./ChangeLog.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: ChangeLog,
} satisfies Meta<typeof ChangeLog>

export default meta

type Story = StoryObj<typeof meta>

export const NotFound: Story = {
  args: {
    logData: {
      logs: [],
      relations: {},
    },
    logType: undefined,
    packageName: undefined,
    page: 0,
  },
}
