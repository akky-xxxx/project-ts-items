import type { GitHubCommit } from "../../../../../../../../../generated/gitHubRest/gitHubRest.ts"
import type { LogItem } from "../../../../../../../../../types/LogItem/LogItem.ts"

const FIRST_LINE_INDEX = 0

type GetLogItem = (commit: GitHubCommit) => LogItem

export const getLogItem: GetLogItem = (commit) => {
  const {
    html_url,
    commit: { committer, message },
  } = commit

  return {
    // タグの日時(GraphQL の committedDate)と揃えて、author ではなく committer の日時を使う
    date: committer?.date,
    displayText: message.split("\n")[FIRST_LINE_INDEX] ?? "",
    href: html_url,
  }
}
