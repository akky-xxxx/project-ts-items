import type { TagsQuery } from "../../../../../../../../../../../generated/gitHubGraphql/graphql.ts"
import type { ReleaseTag } from "../../../../../../../../../../../types/ReleaseTag/ReleaseTag.ts"

type TagNode = NonNullable<
  NonNullable<NonNullable<NonNullable<TagsQuery["repository"]>["refs"]>["nodes"]>[number]
>
type Target = NonNullable<TagNode["target"]>

/** タグが指す commit の日時を返す。annotated tag は、その先の commit の日時を返す */
const getCommittedDate = (target: Target): string | undefined => {
  if ("committedDate" in target) {
    return target.committedDate
  }
  if ("target" in target && "committedDate" in target.target) {
    return target.target.committedDate
  }
  return undefined
}

/**
 * @description
 * クエリの結果の ref を、タグ名と日時に変換する。
 * ref が null のとき、commit を指していない(日時が無い)ときは undefined を返す
 */
export const getReleaseTag = (node: TagNode | null): ReleaseTag | undefined => {
  if (node === null || node.target === null) {
    return undefined
  }

  const date = getCommittedDate(node.target)
  return date === undefined ? undefined : { date, name: node.name }
}
