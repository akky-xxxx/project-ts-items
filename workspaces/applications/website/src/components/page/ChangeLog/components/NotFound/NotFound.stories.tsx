import { EN_LOCALE_FOR_STORYBOOK } from "../../../../../tests/EN_LOCALE_FOR_STORYBOOK/EN_LOCALE_FOR_STORYBOOK.ts"
import { JA_LOCALE_FOR_STORYBOOK } from "../../../../../tests/JA_LOCALE_FOR_STORYBOOK/JA_LOCALE_FOR_STORYBOOK.ts"
import { NotFound } from "./NotFound.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: NotFound,
} satisfies Meta<typeof NotFound>

export default meta

type Story = StoryObj<typeof meta>

export const En: Story = {
  ...EN_LOCALE_FOR_STORYBOOK,
}

export const Ja: Story = {
  ...JA_LOCALE_FOR_STORYBOOK,
}
