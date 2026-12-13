import { useFormatter } from "next-intl"

import { BLANK_LINK_PROPERTIES } from "../../../../../constants/BLANK_LINK_PROPERTIES/BLANK_LINK_PROPERTIES.ts"

import type { LogData } from "../../../../../types/LogData/LogData.ts"
import type { FC } from "react"

import styles from "./changeLogList.module.css"

type Props = {
  logData: LogData
}

export const ChangeLogList: FC<Props> = (props) => {
  const { logData } = props
  const format = useFormatter()

  return (
    <ol className={styles.root}>
      {logData.logs.map((datum) => {
        const { date, displayText, href } = datum
        const aProps = {
          ...BLANK_LINK_PROPERTIES,
          className: styles.logItem,
          href,
        }

        if (date === undefined) {
          return (
            <li key={href}>
              <a {...aProps}>{displayText}</a>
            </li>
          )
        }

        const datetime = new Date(date ?? "")
        const displayDate = format.dateTime(datetime, {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        })

        return (
          <li key={href}>
            <a {...aProps}>
              <time dateTime={date}>{displayDate}</time>
              {displayText}
            </a>
          </li>
        )
      })}
    </ol>
  )
}
