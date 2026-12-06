import type { GitHubGitRef } from "../../../../../../../../../generated/gitHubRest/gitHubRest.ts"
import type { LogItem } from "../../../../../../../../../types/LogItem/LogItem.ts"

type GetLogItem = (datum: GitHubGitRef) => LogItem

export const getLogItem: GetLogItem = (datum) => {
  const { ref } = datum
  const tagName = ref.replace("refs/tags/", "")
  const href = `https://github.com/akky-xxxx/project-ts-items/releases/tag/${tagName}`

  return {
    displayText: tagName,
    href,
  }
}
