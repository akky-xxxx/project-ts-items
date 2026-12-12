import { notFound } from "next/navigation"

import { FETCH_RESULT_FALLBACK } from "../../constants/FETCH_RESULT_FALLBACK/FETCH_RESULT_FALLBACK.ts"
import { PER_PAGE } from "../../constants/PER_PAGE/PER_PAGE.ts"
import { compareFetchData } from "./modules/compareFetchData/compareFetchData.ts"
import { fetchCachedTags } from "./modules/fetchCachedTags/fetchCachedTags.ts"
import { getLogItem } from "./modules/getLogItem/getLogItem.ts"
import { getRelations } from "./modules/getRelations/getRelations.ts"

import type { LogData } from "../../../../../../../types/LogData/LogData.ts"
import type { PackageName } from "../../../../../../../types/PackageName/PackageName.ts"
import type { ReleaseTag } from "../../../../../../../types/ReleaseTag/ReleaseTag.ts"

const LENGTH_TO_INDEX = -1
const MIN_LAST_PAGE = 1

type Input = {
  packageName: PackageName | undefined
  page: number
}
type FetchReleases = (input: Input) => Promise<LogData>

/** パッケージのタグを返す。未指定のときは該当0件、取得に失敗したときは undefined を返す */
const getTags = async (packageName: PackageName | undefined): Promise<ReleaseTag[] | undefined> => {
  if (packageName === undefined) {
    return []
  }
  try {
    return await fetchCachedTags(packageName)
  } catch {
    return undefined
  }
}

export const fetchReleases: FetchReleases = async (input) => {
  const { packageName, page } = input
  const tags = await getTags(packageName)
  if (tags === undefined) {
    return FETCH_RESULT_FALLBACK
  }

  const allPages = Math.ceil(tags.length / PER_PAGE)
  // 該当0件でも1ページ目は空の一覧として表示するため、最終ページは1以上にする
  if (page > Math.max(allPages, MIN_LAST_PAGE)) {
    notFound()
  }
  return {
    logs: tags
      .map(getLogItem)
      .toSorted(compareFetchData)
      .slice((page + LENGTH_TO_INDEX) * PER_PAGE, (page + LENGTH_TO_INDEX) * PER_PAGE + PER_PAGE),
    relations: getRelations({ allPages, page }),
  }
}
