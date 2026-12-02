import type { LogData } from "../../types.ts"

export const FETCH_RESULT_FALLBACK = {
  logs: [],
  relations: {},
} as const satisfies LogData
