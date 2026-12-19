import { useTranslations } from "next-intl"

import { Link } from "../../../../../../utilities/navigation/navigation.ts"
import { Heading } from "../../../../../ui/Heading/Heading.tsx"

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
    packageNameText,
    versionText,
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

            {packageNameText}
          </Link>
        </Heading>

        <div className={styles.version}>{versionText}</div>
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
