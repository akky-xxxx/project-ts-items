export type LogItem = {
  /** Commit・タグの日時(ISO 8601)。取得できない場合は undefined */
  date: string | undefined
  href: string
  displayText: string
}
