import { PackageCard } from "./components/ui/PackageCard/PackageCard.tsx"

import type { LaneNumber, PackageCardListProps } from "./types.ts"
import type { FC } from "react"

import styles from "./packageCardList.module.css"

const LANE_CLASS_NAMES = {
  1: styles.rootSingle,
  2: styles.rootDouble,
} as const satisfies Record<LaneNumber, string>

const IS_DESCRIPTION_CLAMPED = {
  1: false,
  2: true,
} as const satisfies Record<LaneNumber, boolean>

export const PackageCardList: FC<PackageCardListProps> = (props) => {
  const { laneNumber, packages } = props

  return (
    <ul className={`${styles.root} ${LANE_CLASS_NAMES[laneNumber]}`}>
      {packages.map((packageProps) => (
        <li key={packageProps.innerLinkHref}>
          <PackageCard
            {...packageProps}
            isDescriptionClamped={IS_DESCRIPTION_CLAMPED[laneNumber]}
          />
        </li>
      ))}
    </ul>
  )
}
