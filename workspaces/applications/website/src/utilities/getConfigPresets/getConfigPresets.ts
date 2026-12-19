import { CONFIG_NAMES } from "../../constants/CONFIG_NAMES/CONFIG_NAMES.ts"
import { isFeatureEnabled } from "../isFeatureEnabled/isFeatureEnabled.ts"

import type { createTranslator, Messages } from "next-intl"

type ConfigNames = typeof CONFIG_NAMES
type DescriptionKey = Parameters<ReturnType<typeof createTranslator<Messages, "pages">>>[0]
type BaseDatum = {
  configName: ConfigNames[keyof ConfigNames]
  descriptionKey: DescriptionKey
  link: string
}
type Datum = BaseDatum & {
  anchor: string
}
const convertBaseDatumToDatum = (baseDatum: BaseDatum): Datum => {
  const { configName, descriptionKey, link } = baseDatum

  return {
    anchor: `#${link}`,
    configName,
    descriptionKey,
    link,
  }
}

type GetConfigPresets = () => Promise<Datum[]>

export const getConfigPresets: GetConfigPresets = async () => {
  const BASE_DATUM_LIST: (BaseDatum | false)[] = [
    {
      configName: CONFIG_NAMES.baseConfig,
      descriptionKey: "oxlintConfigConfigurationList.baseConfigDescription",
      link: "base-config",
    },
    (await isFeatureEnabled("oxlintReactDetailPagesFeature")) && {
      configName: CONFIG_NAMES.reactConfig,
      descriptionKey: "oxlintConfigConfigurationList.reactConfigDescription",
      link: "react-config",
    },
    (await isFeatureEnabled("oxlintNextDetailPagesFeature")) && {
      configName: CONFIG_NAMES.nextConfig,
      descriptionKey: "oxlintConfigConfigurationList.nextConfigDescription",
      link: "next-config",
    },
    (await isFeatureEnabled("oxlintVitestDetailPagesFeature")) && {
      configName: CONFIG_NAMES.vitestConfig,
      descriptionKey: "oxlintConfigConfigurationList.vitestConfigDescription",
      link: "vitest-config",
    },
    (await isFeatureEnabled("oxlintStorybookDetailPagesFeature")) && {
      configName: CONFIG_NAMES.storybookConfig,
      descriptionKey: "oxlintConfigConfigurationList.storybookConfigDescription",
      link: "storybook-config",
    },
  ]

  return BASE_DATUM_LIST.filter((maybeBaseDatum) => maybeBaseDatum !== false).map(
    convertBaseDatumToDatum,
  )
}
