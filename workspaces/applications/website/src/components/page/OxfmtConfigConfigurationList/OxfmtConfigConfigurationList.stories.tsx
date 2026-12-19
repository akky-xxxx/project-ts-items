import { CONFIG_NAMES } from "../../../constants/CONFIG_NAMES/CONFIG_NAMES.ts"
import { EN_LOCALE_FOR_STORYBOOK } from "../../../tests/EN_LOCALE_FOR_STORYBOOK/EN_LOCALE_FOR_STORYBOOK.ts"
import { JA_LOCALE_FOR_STORYBOOK } from "../../../tests/JA_LOCALE_FOR_STORYBOOK/JA_LOCALE_FOR_STORYBOOK.ts"
import { OxfmtConfigConfigurationList } from "./OxfmtConfigConfigurationList.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  args: {
    configPresets: [
      {
        anchor: "#base-config",
        configName: CONFIG_NAMES.baseConfig,
        descriptionKey: "oxlintConfigConfigurationList.baseConfigDescription",
        link: "base-config",
      },
      {
        anchor: "#react-config",
        configName: CONFIG_NAMES.reactConfig,
        descriptionKey: "oxlintConfigConfigurationList.reactConfigDescription",
        link: "react-config",
      },
      {
        anchor: "#next-config",
        configName: CONFIG_NAMES.nextConfig,
        descriptionKey: "oxlintConfigConfigurationList.nextConfigDescription",
        link: "next-config",
      },
      {
        anchor: "#vitest-config",
        configName: CONFIG_NAMES.vitestConfig,
        descriptionKey: "oxlintConfigConfigurationList.vitestConfigDescription",
        link: "vitest-config",
      },
      {
        anchor: "#storybook-config",
        configName: CONFIG_NAMES.storybookConfig,
        descriptionKey: "oxlintConfigConfigurationList.storybookConfigDescription",
        link: "storybook-config",
      },
    ],
  },
  component: OxfmtConfigConfigurationList,
} satisfies Meta<typeof OxfmtConfigConfigurationList>

export default meta

type Story = StoryObj<typeof meta>

export const En: Story = {
  ...EN_LOCALE_FOR_STORYBOOK,
}

export const Ja: Story = {
  ...JA_LOCALE_FOR_STORYBOOK,
}
