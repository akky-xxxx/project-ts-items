import type { LogItem } from "../../../../../../../../../types/LogItem/LogItem.ts"
import type { ReleaseTag } from "../../../../../../../../../types/ReleaseTag/ReleaseTag.ts"

type GetLogItem = (tag: ReleaseTag) => LogItem

export const getLogItem: GetLogItem = (tag) => {
  const { date, name } = tag
  const href = `https://github.com/akky-xxxx/project-ts-items/releases/tag/${name}`

  return {
    date,
    displayText: name,
    href,
  }
}
