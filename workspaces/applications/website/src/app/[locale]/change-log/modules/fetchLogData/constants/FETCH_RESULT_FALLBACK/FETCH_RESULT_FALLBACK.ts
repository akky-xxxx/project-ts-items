import type { LogData } from "../../../../../../../types/LogData/LogData.ts"

export const FETCH_RESULT_FALLBACK = {
  logs: [],
  relations: {},
} as const satisfies LogData
