import { useTranslations } from "next-intl"

import { LogTypeSwitcher } from "./clientComponents/LogTypeSwitcher/LogTypeSwitcher.tsx"
import { PackageSwitcher } from "./clientComponents/PackageSwitcher/PackageSwitcher.tsx"
import { PaginationLink } from "./clientComponents/PaginationLink/PaginationLink.tsx"
import { ChangeLogList } from "./components/ChangeLogList/ChangeLogList.tsx"
import { NotFound } from "./components/NotFound/NotFound.tsx"

import type { LogData } from "../../../types/LogData/LogData.ts"
import type { LogType } from "../../../types/LogType/LogType.ts"
import type { PackageName } from "../../../types/PackageName/PackageName.ts"
import type { FC } from "react"

import styles from "./changeLog.module.css"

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

  if (logData === undefined || logData.logs.length === EMPTY_ARRAY_LENGTH) {
    return <NotFound />
  }

  return (
    <main className={styles.root}>
      <LogTypeSwitcher selectedLogType={logType} />

      <PackageSwitcher selectedPackageName={packageName} />

      <ChangeLogList logData={logData} />

      <div className={styles.pagination}>
        <PaginationLink page={logData.relations.first}>&lt;&lt;</PaginationLink>
        <PaginationLink page={logData.relations.prev}>&lt;</PaginationLink>
        <div className={styles.currentPage}>{pagesTranslate("changeLog.pageNumber", { page })}</div>
        <PaginationLink page={logData.relations.next}>&gt;</PaginationLink>
        <PaginationLink page={logData.relations.last}>&gt;&gt;</PaginationLink>
      </div>
    </main>
  )
}
