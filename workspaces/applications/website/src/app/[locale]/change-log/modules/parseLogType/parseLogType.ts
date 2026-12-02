import { logTypeSchema } from "../../../../../components/page/ChangeLog/schemas/logTypeSchema/logTypeSchema.ts"

import type { LogType } from "../../../../../components/page/ChangeLog/types.ts"

export const parseLogType = (input: string | undefined): LogType | undefined => {
  try {
    return logTypeSchema.parse(input)
  } catch {
    return undefined
  }
}
