import { useTranslations } from "next-intl"
import { Suspense } from "react"

import { PROJECT_NAME } from "../../../../../../constants/PROJECT_NAME/PROJECT_NAME.ts"
import { Link } from "../../../../../../utilities/navigation/navigation.ts"
import { FetchedPackageVersion } from "../../../../../feature/FetchedPackageVersion/FetchedPackageVersion.tsx"
import { Heading } from "../../../../../ui/Heading/Heading.tsx"
import { Skeleton } from "../../../../../ui/Skeleton/Skeleton.tsx"

import type { PackageCardProps } from "./types.ts"
import type { FC } from "react"

import styles from "./packageCard.module.css"

export const PackageCard: FC<PackageCardProps> = (props) => {
  const {
    descriptionNode,
    headingTag,
    innerLinkHref,
    isDescriptionClamped = false,
    packageLogoNode,
    packageName,
  } = props
  const componentsTranslate = useTranslations("components")
  const descriptionClassName = isDescriptionClamped
    ? `${styles.description} ${styles.descriptionClamped}`
    : styles.description

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <Heading headingTag={headingTag}>
          <Link className={styles.link} href={innerLinkHref}>
            {packageLogoNode}
            {PROJECT_NAME}/{packageName}
          </Link>
        </Heading>

        <div className={styles.version}>
          <Suspense fallback={<Skeleton width="4em" />}>
            <FetchedPackageVersion packageName={packageName} />
          </Suspense>
        </div>
      </header>

      <div className={styles.body}>
        <p className={descriptionClassName}>{descriptionNode}</p>

        <span aria-hidden="true" className={styles.linkText}>
          {componentsTranslate("ui.packageCard.linkText")} &gt;
        </span>
      </div>
    </div>
  )
}
