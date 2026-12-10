import type { FeatureFlag } from "../../types/FeatureFlag/FeatureFlag.ts"

export const localFeatureFlag = {
  changeLogPagesFeature: "enabled",
  oxlintDetailPagesFeature: "enabled",
  oxlintNextDetailPagesFeature: "enabled",
  oxlintReactDetailPagesFeature: "enabled",
  oxlintStorybookDetailPagesFeature: "enabled",
  oxlintVitestDetailPagesFeature: "enabled",
  reactTypesPagesFeature: "enabled",
  sampleFeature: "enabled",
  searchFeature: "enabled",
} as const satisfies FeatureFlag
