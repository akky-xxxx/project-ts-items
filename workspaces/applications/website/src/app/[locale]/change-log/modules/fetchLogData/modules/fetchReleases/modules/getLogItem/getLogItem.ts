import type { LogItem } from "../../../../../../../../../components/page/ChangeLog/types.ts"
import type { GitHubGitRef } from "../../../../../../../../../generated/gitHubRest/gitHubRest.ts"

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
