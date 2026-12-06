import { FetchedFeatureEnabled } from "../../../components/feature/FetchedFeatureEnabled/FetchedFeatureEnabled.tsx"
import { ChangeLog } from "../../../components/page/ChangeLog/ChangeLog.tsx"
import { logTypeSchema } from "../../../schemas/logTypeSchema/logTypeSchema.ts"
import { packageNameSchema } from "../../../schemas/packageNameSchema/packageNameSchema.ts"
import { fetchLogData } from "./modules/fetchLogData/fetchLogData.ts"
import { parseBySchema } from "./modules/parseBySchema/parseBySchema.ts"
import { parsePage } from "./modules/parsePage/parsePage.ts"

import type { changeLogQueryKeySchema } from "../../../schemas/changeLogQueryKeySchema/changeLogQueryKeySchema.ts"
import type { ReactNode } from "react"
import type * as z from "zod/mini"

const DEFAULT_PAGE = 1

type QueryKey = z.output<typeof changeLogQueryKeySchema>
type Props = {
  searchParams: Promise<Partial<Record<QueryKey, string>>>
}

const Page = async (props: Props): Promise<ReactNode> => {
  const { searchParams } = props
  const { logType, packageName, page } = await searchParams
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
