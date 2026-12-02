import type { LogItem } from "../../../../../../../../../components/page/ChangeLog/types.ts"
import type { GitHubCommit } from "../../../../../../../../../generated/gitHubRest/gitHubRest.ts"

const FIRST_LINE_INDEX = 0

type GetLogItem = (commit: GitHubCommit) => LogItem

export const getLogItem: GetLogItem = (commit) => {
  const {
    html_url,
    commit: { message },
  } = commit

  return {
    displayText: message.split("\n")[FIRST_LINE_INDEX] ?? "",
    href: html_url,
  }
}
