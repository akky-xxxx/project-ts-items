import { FetchedFeatureEnabled } from "../../../components/feature/FetchedFeatureEnabled/FetchedFeatureEnabled.tsx"
import { ChangeLog } from "../../../components/page/ChangeLog/ChangeLog.tsx"
import { logTypeSchema } from "../../../schemas/logTypeSchema/logTypeSchema.ts"
import { packageNameSchema } from "../../../schemas/packageNameSchema/packageNameSchema.ts"
import { fetchLogData } from "./modules/fetchLogData/fetchLogData.ts"
import { parseBySchema } from "./modules/parseBySchema/parseBySchema.ts"
import { parsePage } from "./modules/parsePage/parsePage.ts"

import type { ChangeLogQueryKey } from "../../../types/ChangeLogQueryKey/ChangeLogQueryKey.ts"
import type { LogType } from "../../../types/LogType/LogType.ts"
import type { PackageName } from "../../../types/PackageName/PackageName.ts"
import type { ReactNode } from "react"

const DEFAULT_PAGE = 1
const DEFAULT_LOG_TYPE = "commits" satisfies LogType
const DEFAULT_PACKAGE_NAME = "oxlint-config" satisfies PackageName

type QueryKey = ChangeLogQueryKey
type Props = {
  searchParams: Promise<Partial<Record<QueryKey, string>>>
}

const Page = async (props: Props): Promise<ReactNode> => {
  const { searchParams } = props
  const {
    logType = DEFAULT_LOG_TYPE,
    packageName = DEFAULT_PACKAGE_NAME,
    page,
  } = await searchParams
  const parsedLogType = parseBySchema(logTypeSchema, logType)
  const parsedPackageName = parseBySchema(packageNameSchema, packageName)
  const parsedPage = parsePage(page) ?? DEFAULT_PAGE
  const logData = await fetchLogData({
    logType: parsedLogType,
    packageName: parsedPackageName,
    page: parsedPage,
  })

  return (
    <FetchedFeatureEnabled
      featureName="changeLogPagesFeature"
      newFeatureElement={
        <ChangeLog
          logData={logData}
          logType={parsedLogType}
          packageName={parsedPackageName}
          page={parsedPage}
        />
      }
    />
  )
}

export default Page
