import type { PackageCardProps } from "./components/ui/PackageCard/types.ts"

export type LaneNumber = 1 | 2

export type PackageCardListProps = {
  laneNumber: LaneNumber
  packages: PackageCardProps[]
}
