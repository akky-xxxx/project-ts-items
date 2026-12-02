import type { logTypeSchema } from "./schemas/logTypeSchema/logTypeSchema.ts"
import type * as z from "zod/mini"

export type Relation = "first" | "last" | "next" | "prev"

export type Relations = Partial<Record<Relation, string>>

export type LogType = z.output<typeof logTypeSchema>

export type LogItem = {
  href: string
  displayText: string
}

export type LogData = {
  logs: LogItem[]
  relations: Relations
}
