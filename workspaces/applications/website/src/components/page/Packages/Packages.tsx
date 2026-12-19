import { useTranslations } from "next-intl"

import { PackageCardList } from "../../layout/PackageCardList/PackageCardList.tsx"
import { Heading } from "../../ui/Heading/Heading.tsx"

import type { PackageCardListProps } from "../../layout/PackageCardList/types.ts"
import type { FC } from "react"

import styles from "./packages.module.css"

type Props = {
  packages: PackageCardListProps["packages"]
}

export const Packages: FC<Props> = (props) => {
  const { packages } = props
  const pagesTranslate = useTranslations("pages")
  const pageTitleText = pagesTranslate("packages.pageTitle")

  return (
    <main className={styles.root}>
      <Heading headingTag="h1">{pageTitleText}</Heading>

      <p className={styles.description}>{pagesTranslate("packages.pageDescription")}</p>

      <div className={styles.packageCardListWrapper}>
        <PackageCardList laneNumber={1} packages={packages} />
      </div>
    </main>
  )
}
