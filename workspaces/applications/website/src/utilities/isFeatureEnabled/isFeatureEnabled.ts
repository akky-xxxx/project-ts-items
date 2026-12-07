import { loadData } from "./modules/loadData/loadData.ts"

import type { FeatureName } from "../../types/FeatureName/FeatureName.ts"

type IsFeatureEnabled = (featureName: FeatureName) => Promise<boolean>

export const isFeatureEnabled: IsFeatureEnabled = async (featureName) => {
  try {
    const json = await loadData()

    return json[featureName] === "enabled"
  } catch {
    return false
  }
}
