import { GITHUB_REST_API_COMMON_OPTIONS } from "../../../../../../../../../../../constants/GITHUB_REST_API_COMMON_OPTIONS/GITHUB_REST_API_COMMON_OPTIONS.ts"
import { gitHubGraphqlFetch } from "../../../../../../../../../../../utilities/gitHubGraphqlFetch/gitHubGraphqlFetch.ts"
import { TAGS_QUERY } from "../TAGS_QUERY/TAGS_QUERY.ts"

import type { TagsQuery } from "../../../../../../../../../../../generated/gitHubGraphql/graphql.ts"
import type { PackageName } from "../../../../../../../../../../../types/PackageName/PackageName.ts"

const [owner, name] = GITHUB_REST_API_COMMON_OPTIONS

type Input = {
  /** 取得を始める位置(前のページの endCursor)。1ページ目は null */
  after: string | null
  packageName: PackageName
}
type TagRefs = NonNullable<NonNullable<TagsQuery["repository"]>["refs"]>

/**
 * @description
 * タグ名に packageName を含むタグを1ページ分(最大100件)取得する。
 * 取得に失敗したとき、repository・refs が無いときは undefined を返す
 */
export const fetchTagPage = async (input: Input): Promise<TagRefs | undefined> => {
  const { after, packageName } = input
  // HTTP 200 のエラー応答も保存されるため、fetch のキャッシュは使わない(保存は fetchCachedTags で行う)
  const data = await gitHubGraphqlFetch(TAGS_QUERY, { after, name, owner, query: packageName })
  return data?.repository?.refs ?? undefined
}
