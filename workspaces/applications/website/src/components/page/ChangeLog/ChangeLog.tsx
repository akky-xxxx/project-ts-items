import { useTranslations } from "next-intl"

import { parsePackageName } from "../../../app/[locale]/change-log/modules/parsePackageName/parsePackageName.ts"
import { BLANK_LINK_PROPERTIES } from "../../../constants/BLANK_LINK_PROPERTIES/BLANK_LINK_PROPERTIES.ts"
import { renderLineBreak } from "../../../utilities/renderLineBreak/renderLineBreak.tsx"
import { LogTypeSwitcher } from "./clientComponents/LogTypeSwitcher/LogTypeSwitcher.tsx"
import { PackageSwitcher } from "./clientComponents/PackageSwitcher/PackageSwitcher.tsx"
import { PaginationLink } from "./clientComponents/PaginationLink/PaginationLink.tsx"
import { NotFound } from "./components/NotFound/NotFound.tsx"

import type { PackageName } from "../../../types/PackageName/PackageName.ts"
import type { LogData, LogType } from "./types.ts"
import type { FC } from "react"

import styles from "./changeLog.module.css"

const DEFAULT_PAGE = 1
const EMPTY_ARRAY_LENGTH = 0

type Props = {
  logType: LogType | undefined
  packageName: PackageName | undefined
  page: number
  logData: LogData | undefined
}

export const ChangeLog: FC<Props> = (props) => {
  const { logData, logType, packageName, page } = props
  const pagesTranslate = useTranslations("pages")
  const parsedPackageName = parsePackageName(packageName)
  const parsedPage = page ?? DEFAULT_PAGE

  if (logData === undefined || logData.logs.length === EMPTY_ARRAY_LENGTH) {
    return <NotFound>{pagesTranslate.rich("changeLog.notFound", { br: renderLineBreak })}</NotFound>
  }

  return (
    <main className={styles.root}>
      <LogTypeSwitcher selectedLogType={logType} />

      <PackageSwitcher selectedPackageName={parsedPackageName} />

      <ol className={styles.logs}>
        {logData.logs.map((datum) => {
          const { displayText, href } = datum

          return (
            <li key={href}>
              <a {...BLANK_LINK_PROPERTIES} href={href} className={styles.logItem}>
                {displayText}
              </a>
            </li>
          )
        })}
      </ol>

      <div className={styles.pagination}>
        <PaginationLink page={logData.relations.first}>&lt;&lt;</PaginationLink>
        <PaginationLink page={logData.relations.prev}>&lt;</PaginationLink>
        <div className={styles.currentPage}>
          {pagesTranslate("changeLog.pageNumber", { page: parsedPage })}
        </div>
        <PaginationLink page={logData.relations.next}>&gt;</PaginationLink>
        <PaginationLink page={logData.relations.last}>&gt;&gt;</PaginationLink>
      </div>
    </main>
  )
}
