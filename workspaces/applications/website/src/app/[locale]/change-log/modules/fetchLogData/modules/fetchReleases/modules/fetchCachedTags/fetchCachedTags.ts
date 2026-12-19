import { unstable_cache } from "next/cache"

import { REVALIDATE_TIME } from "../../../../../../../../../constants/REVALIDATE_TIME/REVALIDATE_TIME.ts"
import { getGitHubGraphqlUrl } from "../../../../../../../../../utilities/getGitHubGraphqlUrl/getGitHubGraphqlUrl.ts"
import { fetchTags } from "../fetchTags/fetchTags.ts"

import type { PackageName } from "../../../../../../../../../types/PackageName/PackageName.ts"
import type { ReleaseTag } from "../../../../../../../../../types/ReleaseTag/ReleaseTag.ts"

/** タグを全ページ取得する。取得に失敗したときは例外を投げる */
const fetchTagsOrThrow = async (packageName: PackageName): Promise<ReleaseTag[]> => {
  const tags = await fetchTags({ after: null, packageName })
  if (tags === undefined) {
    throw new Error(`Failed to fetch the tags of ${packageName}`)
  }
  return tags
}

/**
 * @description
 * パッケージのタグを取得し、取得に成功した結果だけを REVALIDATE_TIME の間キャッシュする。
 * キーは GraphQL のリクエスト先と packageName を含む(リクエスト先を変えた後に、前のホストの結果を返さないため)。
 * リクエスト先は、build 時の値で固定されないよう、呼び出しのたびに読む。
 * GraphQL はエラーでも HTTP 200 を返すため、fetch のキャッシュでは失敗した応答も保存されてしまう。
 * unstable_cache は例外を投げた結果を保存しない(再検証で失敗したときは、前の結果を使い続ける)。
 * 取得に失敗したときは例外を投げる
 */
export const fetchCachedTags = async (packageName: PackageName): Promise<ReleaseTag[]> =>
  unstable_cache(fetchTagsOrThrow, ["fetchCachedTags", getGitHubGraphqlUrl()], {
    revalidate: REVALIDATE_TIME,
  })(packageName)
