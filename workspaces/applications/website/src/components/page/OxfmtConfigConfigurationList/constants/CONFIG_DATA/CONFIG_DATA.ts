import { CONFIG_NAMES } from "../../../../../constants/CONFIG_NAMES/CONFIG_NAMES.ts"

import type { createTranslator, Messages } from "next-intl"

type Datum = {
  configName: string
  descriptionKey: Parameters<ReturnType<typeof createTranslator<Messages, "pages">>>[0]
  link: string
}

export const CONFIG_DATA = [
  {
    configName: CONFIG_NAMES.baseConfig,
    descriptionKey: "oxlintConfigConfigurationList.baseConfigDescription",
    link: "base-config",
  },
  {
    configName: CONFIG_NAMES.reactConfig,
    descriptionKey: "oxlintConfigConfigurationList.reactConfigDescription",
    link: "react-config",
  },
  {
    configName: CONFIG_NAMES.nextConfig,
    descriptionKey: "oxlintConfigConfigurationList.nextConfigDescription",
    link: "next-config",
  },
  {
    configName: CONFIG_NAMES.vitestConfig,
    descriptionKey: "oxlintConfigConfigurationList.vitestConfigDescription",
    link: "vitest-config",
  },
  {
    configName: CONFIG_NAMES.storybookConfig,
    descriptionKey: "oxlintConfigConfigurationList.storybookConfigDescription",
    link: "storybook-config",
  },
] as const satisfies Datum[]
