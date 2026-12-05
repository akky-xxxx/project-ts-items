import type { LogItem } from "../LogItem/LogItem.ts"
import type { PaginationRelations } from "../PaginationRelations/PaginationRelations.ts"

export type LogData = {
  logs: LogItem[]
  relations: PaginationRelations
}
