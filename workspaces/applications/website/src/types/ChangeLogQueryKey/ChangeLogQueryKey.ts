import type { changeLogQueryKeySchema } from "../../schemas/changeLogQueryKeySchema/changeLogQueryKeySchema.ts"
import type * as z from "zod/mini"

export type ChangeLogQueryKey = z.output<typeof changeLogQueryKeySchema>
