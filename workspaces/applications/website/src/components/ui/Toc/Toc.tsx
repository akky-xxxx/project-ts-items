import { useTranslations } from "next-intl"

import { ResponsiveDisclosure } from "../../../clientComponents/feature/ResponsiveDisclosure/ResponsiveDisclosure.tsx"
import { TocList } from "./clientComponents/TocList/TocList.tsx"

import type { ComponentProps, FC } from "react"

import styles from "./toc.module.css"

type Props = {
  items: ComponentProps<typeof TocList>["items"]
}

export const Toc: FC<Props> = (props) => {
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
