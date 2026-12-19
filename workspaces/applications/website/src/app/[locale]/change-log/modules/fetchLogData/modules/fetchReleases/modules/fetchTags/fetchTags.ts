import { fetchTagPage } from "./modules/fetchTagPage/fetchTagPage.ts"
import { getReleaseTag } from "./modules/getReleaseTag/getReleaseTag.ts"

import type { PackageName } from "../../../../../../../../../types/PackageName/PackageName.ts"
import type { ReleaseTag } from "../../../../../../../../../types/ReleaseTag/ReleaseTag.ts"

type Input = {
  /** 取得を始める位置(前のページの endCursor)。1ページ目は null */
  after: string | null
  packageName: PackageName
}

/**
 * @description
 * パッケージのタグを、指す commit の日時とあわせて全ページ取得する(並び順は保証しない)。
 * GraphQL の query は部分一致のため、タグ名が packageName で始まるものだけを返す(REST の matching-refs と同じ前方一致)。
 * いずれかのページの取得に失敗したときは undefined を返す
 */
export const fetchTags = async (input: Input): Promise<ReleaseTag[] | undefined> => {
  const { packageName } = input
  const refs = await fetchTagPage(input)
  if (refs === undefined) {
    return undefined
  }

  const tags = (refs.nodes ?? [])
    .map(getReleaseTag)
    .filter((tag) => tag !== undefined)
    .filter((tag) => tag.name.startsWith(packageName))
  if (!refs.pageInfo.hasNextPage) {
    return tags
  }

  const restTags = await fetchTags({ after: refs.pageInfo.endCursor, packageName })
  return restTags === undefined ? undefined : [...tags, ...restTags]
}
