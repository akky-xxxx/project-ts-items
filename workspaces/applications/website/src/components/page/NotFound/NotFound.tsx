import { useTranslations } from "next-intl"

import { renderLineBreak } from "../../../utilities/renderLineBreak/renderLineBreak.tsx"
import { PackageCardList } from "../../layout/PackageCardList/PackageCardList.tsx"
import { Heading } from "../../ui/Heading/Heading.tsx"

import type { PackageCardListProps } from "../../layout/PackageCardList/types.ts"
import type { FC } from "react"

import styles from "./notFound.module.css"

type Props = {
  packages: PackageCardListProps["packages"]
}

export const NotFound: FC<Props> = (props) => {
  const { packages } = props
  const pagesTranslate = useTranslations("pages")

  return (
    <main className={styles.root}>
      <hgroup>
        <Heading headingTag="h1">404</Heading>
        <p className={styles.h1SubTitle}>{pagesTranslate("notFound.pageSubTitle")}</p>
      </hgroup>

      <p className={styles.p}>
        {pagesTranslate.rich("notFound.pageDescription", { br: renderLineBreak })}
      </p>

      <section className={styles.section}>
        <Heading headingTag="h2">{pagesTranslate("notFound.packageTitleText")}</Heading>

        <PackageCardList laneNumber={2} packages={packages} />
      </section>
    </main>
  )
}
