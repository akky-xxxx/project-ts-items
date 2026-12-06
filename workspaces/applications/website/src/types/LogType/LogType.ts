import type { logTypeSchema } from "../../schemas/logTypeSchema/logTypeSchema.ts"
import type * as z from "zod/mini"

export type LogType = z.output<typeof logTypeSchema>
