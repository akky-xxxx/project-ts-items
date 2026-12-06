import { useTranslations } from "next-intl"

import { renderLineBreak } from "../../../../../utilities/renderLineBreak/renderLineBreak.tsx"

import type { FC } from "react"

import styles from "./notFound.module.css"

export const NotFound: FC = () => {
  const pagesTranslate = useTranslations("pages")

  return (
    <p className={styles.root}>
      {pagesTranslate.rich("changeLog.notFound", { br: renderLineBreak })}
    </p>
  )
}
