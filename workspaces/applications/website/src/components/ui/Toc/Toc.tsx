import { useTranslations } from "next-intl"

import { ResponsiveDisclosure } from "../../../clientComponents/feature/ResponsiveDisclosure/ResponsiveDisclosure.tsx"
import { TocList } from "./clientComponents/TocList/TocList.tsx"

import type { TocProps } from "./types.ts"
import type { FC } from "react"

import styles from "./toc.module.css"

export const Toc: FC<TocProps> = (props) => {
  const { items } = props
  const docsLayoutTranslate = useTranslations("docsLayout")

  return (
    <nav aria-label={docsLayoutTranslate("toc")} className={styles.root}>
      <ResponsiveDisclosure collapsibleOn="smallAndMedium" label={docsLayoutTranslate("toc")}>
        <p className={styles.p}>{docsLayoutTranslate("toc")}</p>

        <TocList items={items} />
      </ResponsiveDisclosure>
    </nav>
  )
}
