import type { PackageName } from "../../../../../../types/PackageName/PackageName.ts"
import type { ReactNode } from "react"

export type PackageCardProps = {
  descriptionNode: ReactNode
  headingTag: "h2" | "h3"
  innerLinkHref: `/${string}`
  isDescriptionClamped?: boolean
  packageLogoNode: ReactNode
  packageName: PackageName
  packageNameText: string
}
