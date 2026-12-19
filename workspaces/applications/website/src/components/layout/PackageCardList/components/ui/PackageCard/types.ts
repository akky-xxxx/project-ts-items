import type { ReactNode } from "react"

export type PackageCardProps = {
  descriptionNode: ReactNode
  headingTag: "h2" | "h3"
  innerLinkHref: `/${string}`
  isDescriptionClamped?: boolean
  packageLogoNode: ReactNode
  packageNameText: string
  versionText: string
}
