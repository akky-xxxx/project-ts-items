import { GITHUB_REST_API_COMMON_OPTIONS } from "../../../../../../../constants/GITHUB_REST_API_COMMON_OPTIONS/GITHUB_REST_API_COMMON_OPTIONS.ts"
import { HTTP_STATUS_OK } from "../../../../../../../constants/HTTP_STATUS_OK/HTTP_STATUS_OK.ts"
import { REVALIDATE_TIME } from "../../../../../../../constants/REVALIDATE_TIME/REVALIDATE_TIME.ts"
import { reposListCommits } from "../../../../../../../generated/gitHubRest/gitHubRest.ts"
import { FETCH_RESULT_FALLBACK } from "../../constants/FETCH_RESULT_FALLBACK/FETCH_RESULT_FALLBACK.ts"
import { PER_PAGE } from "../../constants/PER_PAGE/PER_PAGE.ts"
import { getLogItem } from "./modules/getLogItem/getLogItem.ts"
import { getPath } from "./modules/getPath/getPath.ts"
import { parseLinkHeader } from "./modules/parseLinkHeader/parseLinkHeader.ts"

import type { LogData } from "../../../../../../../types/LogData/LogData.ts"
import type { PackageName } from "../../../../../../../types/PackageName/PackageName.ts"

type Input = {
  packageName: PackageName | undefined
  page: number
}
type FetchCommits = (input: Input) => Promise<LogData>

export const fetchCommits: FetchCommits = async (input) => {
  const { packageName, page } = input

  const path = getPath(packageName)

  return reposListCommits(
    ...GITHUB_REST_API_COMMON_OPTIONS,
    {
      page,
      path,
      per_page: PER_PAGE,
      sha: "main",
    },
    { next: { revalidate: REVALIDATE_TIME } },
  ).then((response) => {
    if (response.status !== HTTP_STATUS_OK || response.data === undefined) {
      return FETCH_RESULT_FALLBACK
    }

    return {
      logs: response.data.map(getLogItem),
      relations: parseLinkHeader(response.headers.get("link")),
    }
  })
}
