import { FETCH_RESULT_FALLBACK } from "../../../../../components/page/ChangeLog/constants/FETCH_RESULT_FALLBACK/FETCH_RESULT_FALLBACK.ts"
import { fetchCommits } from "./modules/fetchCommits/fetchCommits.ts"
import { fetchReleases } from "./modules/fetchReleases/fetchReleases.ts"

import type { LogData, LogType } from "../../../../../components/page/ChangeLog/types.ts"
import type { PackageName } from "../../../../../types/PackageName/PackageName.ts"

const DEFAULT_LOG_TYPE = "commits" satisfies LogType

type Input = {
  logType: LogType | undefined
  packageName: PackageName | undefined
  page: number
}
type FetchLogData = (input: Input) => Promise<LogData>

export const fetchLogData: FetchLogData = async (input) => {
  const { logType = DEFAULT_LOG_TYPE, packageName, page } = input
  if (logType === undefined) {
    return FETCH_RESULT_FALLBACK
  }
  switch (logType) {
    case "commits": {
      return fetchCommits({ packageName, page })
    }
    case "releases": {
      return fetchReleases({ packageName, page })
    }
    default: {
      return logType satisfies never
    }
  }
}
