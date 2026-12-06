import { fetchCommits } from "./modules/fetchCommits/fetchCommits.ts"
import { fetchReleases } from "./modules/fetchReleases/fetchReleases.ts"

import type { LogData } from "../../../../../types/LogData/LogData.ts"
import type { LogType } from "../../../../../types/LogType/LogType.ts"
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
