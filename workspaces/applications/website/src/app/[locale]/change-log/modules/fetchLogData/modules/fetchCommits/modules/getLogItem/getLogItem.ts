import type { GitHubCommit } from "../../../../../../../../../generated/gitHubRest/gitHubRest.ts"
import type { LogItem } from "../../../../../../../../../types/LogItem/LogItem.ts"

const FIRST_LINE_INDEX = 0

type GetLogItem = (commit: GitHubCommit) => LogItem

export const getLogItem: GetLogItem = (commit) => {
  const {
    html_url,
    commit: { committer, message },
  } = commit
  console.log(committer?.date)

  return {
    displayText: message.split("\n")[FIRST_LINE_INDEX] ?? "",
    href: html_url,
  }
}
