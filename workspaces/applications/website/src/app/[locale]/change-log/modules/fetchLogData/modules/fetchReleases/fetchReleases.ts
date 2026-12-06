import { notFound } from "next/navigation"

import { GITHUB_REST_API_COMMON_OPTIONS } from "../../../../../../../constants/GITHUB_REST_API_COMMON_OPTIONS/GITHUB_REST_API_COMMON_OPTIONS.ts"
import { HTTP_STATUS_OK } from "../../../../../../../constants/HTTP_STATUS_OK/HTTP_STATUS_OK.ts"
import { REVALIDATE_TIME } from "../../../../../../../constants/REVALIDATE_TIME/REVALIDATE_TIME.ts"
import { gitListMatchingRefs } from "../../../../../../../generated/gitHubRest/gitHubRest.ts"
import { FETCH_RESULT_FALLBACK } from "../../constants/FETCH_RESULT_FALLBACK/FETCH_RESULT_FALLBACK.ts"
import { PER_PAGE } from "../../constants/PER_PAGE/PER_PAGE.ts"
import { compareFetchData } from "./modules/compareFetchData/compareFetchData.ts"
import { getLogItem } from "./modules/getLogItem/getLogItem.ts"
import { getRelations } from "./modules/getRelations/getRelations.ts"
import { getRepo } from "./modules/getRepo/getRepo.ts"

import type { LogData } from "../../../../../../../types/LogData/LogData.ts"
import type { PackageName } from "../../../../../../../types/PackageName/PackageName.ts"

const LENGTH_TO_INDEX = -1
const MIN_LAST_PAGE = 1

type Input = {
  packageName: PackageName | undefined
  page: number
}
type FetchReleases = (input: Input) => Promise<LogData>

export const fetchReleases: FetchReleases = async (input) => {
  const { packageName, page } = input

  return gitListMatchingRefs(...GITHUB_REST_API_COMMON_OPTIONS, getRepo({ packageName }), {
    next: { revalidate: REVALIDATE_TIME },
  }).then((response) => {
    if (response.status !== HTTP_STATUS_OK) {
      return FETCH_RESULT_FALLBACK
    }

    const allPages = Math.ceil(response.data.length / PER_PAGE)
    // 該当0件でも1ページ目は空の一覧として表示するため、最終ページは1以上にする
    if (page > Math.max(allPages, MIN_LAST_PAGE)) {
      notFound()
    }
    return {
      logs: response.data
        .map(getLogItem)
        .toSorted(compareFetchData)
        .slice((page + LENGTH_TO_INDEX) * PER_PAGE, (page + LENGTH_TO_INDEX) * PER_PAGE + PER_PAGE),
      relations: getRelations({ allPages, page }),
    }
  })
}
