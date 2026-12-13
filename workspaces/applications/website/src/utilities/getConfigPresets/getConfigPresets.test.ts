import { describe, expect, it, vi } from "vitest"

import { loadData } from "../isFeatureEnabled/modules/loadData/loadData.ts"
import { getConfigPresets } from "./getConfigPresets.ts"

vi.mock(import("../isFeatureEnabled/modules/loadData/loadData.ts"), () => ({
  loadData: vi.fn<typeof loadData>(),
}))

const ALL_CONFIG_PRESETS = [
  {
    anchor: "#base-config",
    configName: "Base config",
    descriptionKey: "oxlintConfigConfigurationList.baseConfigDescription",
    link: "base-config",
  },
  {
    anchor: "#react-config",
    configName: "React config",
    descriptionKey: "oxlintConfigConfigurationList.reactConfigDescription",
    link: "react-config",
  },
  {
    anchor: "#next-config",
    configName: "Next config",
    descriptionKey: "oxlintConfigConfigurationList.nextConfigDescription",
    link: "next-config",
  },
  {
    anchor: "#vitest-config",
    configName: "Vitest config",
    descriptionKey: "oxlintConfigConfigurationList.vitestConfigDescription",
    link: "vitest-config",
  },
  {
    anchor: "#storybook-config",
    configName: "Storybook config",
    descriptionKey: "oxlintConfigConfigurationList.storybookConfigDescription",
    link: "storybook-config",
  },
]

const getLinks = async () => {
  const configPresets = await getConfigPresets()
  return configPresets.map((configPreset) => configPreset.link)
}

describe(getConfigPresets, () => {
  it("全ての feature flag が無効のとき、base config だけを返す", async () => {
    expect.hasAssertions()

    vi.mocked(loadData).mockResolvedValue({
      oxlintNextDetailPagesFeature: "disabled",
      oxlintReactDetailPagesFeature: "disabled",
      oxlintStorybookDetailPagesFeature: "disabled",
      oxlintVitestDetailPagesFeature: "disabled",
    })

    await expect(getLinks()).resolves.toStrictEqual(["base-config"])
  })

  it("全ての feature flag が有効のとき、全ての config をこの順で返す", async () => {
    expect.hasAssertions()

    vi.mocked(loadData).mockResolvedValue({
      oxlintNextDetailPagesFeature: "enabled",
      oxlintReactDetailPagesFeature: "enabled",
      oxlintStorybookDetailPagesFeature: "enabled",
      oxlintVitestDetailPagesFeature: "enabled",
    })

    await expect(getConfigPresets()).resolves.toStrictEqual(ALL_CONFIG_PRESETS)
  })

  it.each([
    ["oxlintReactDetailPagesFeature", "react-config"],
    ["oxlintNextDetailPagesFeature", "next-config"],
    ["oxlintVitestDetailPagesFeature", "vitest-config"],
    ["oxlintStorybookDetailPagesFeature", "storybook-config"],
  ] as const)("%s だけが有効のとき、base config と %s を返す", async (featureName, link) => {
    expect.hasAssertions()

    vi.mocked(loadData).mockResolvedValue({ [featureName]: "enabled" })

    await expect(getLinks()).resolves.toStrictEqual(["base-config", link])
  })
})
