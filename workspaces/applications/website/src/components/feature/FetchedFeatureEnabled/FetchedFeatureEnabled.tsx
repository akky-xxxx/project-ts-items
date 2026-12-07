import { isFeatureEnabled } from "../../../utilities/isFeatureEnabled/isFeatureEnabled.ts"

import type { FeatureName } from "../../../types/FeatureName/FeatureName.ts"
import type { ReactNode } from "react"

type Props = {
  currentFeatureElement?: ReactNode
  featureName: FeatureName
  newFeatureElement: ReactNode
}
type FetchedFeatureEnabledType = (props: Props) => Promise<ReactNode>

export const FetchedFeatureEnabled: FetchedFeatureEnabledType = async (props) => {
  const { currentFeatureElement, featureName, newFeatureElement } = props

  if (await isFeatureEnabled(featureName)) {
    return newFeatureElement
  }

  return currentFeatureElement ?? null
}
