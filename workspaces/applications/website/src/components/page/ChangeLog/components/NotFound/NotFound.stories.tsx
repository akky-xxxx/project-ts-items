import { DummyForStorybook } from "../../../../../tests/DummyForStorybook/DummyForStorybook.tsx"
import { NotFound } from "./NotFound.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: NotFound,

  args: {
    children: <DummyForStorybook label="children" />,
  },
} satisfies Meta<typeof NotFound>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
