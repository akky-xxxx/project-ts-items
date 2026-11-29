import { EN_LOCALE_FOR_STORYBOOK } from "../../../tests/EN_LOCALE_FOR_STORYBOOK/EN_LOCALE_FOR_STORYBOOK.ts"
import { JA_LOCALE_FOR_STORYBOOK } from "../../../tests/JA_LOCALE_FOR_STORYBOOK/JA_LOCALE_FOR_STORYBOOK.ts"
import { OxlintConfigBaseConfigRules } from "./OxlintConfigBaseConfigRules.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: OxlintConfigBaseConfigRules,
} satisfies Meta<typeof OxlintConfigBaseConfigRules>

export default meta

type Story = StoryObj<typeof meta>

export const En: Story = {
  ...EN_LOCALE_FOR_STORYBOOK,
}

export const Ja: Story = {
  ...JA_LOCALE_FOR_STORYBOOK,
}
