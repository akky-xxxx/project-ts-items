import type { themeSchema } from "../../schemas/themeSchema/themeSchema.ts"
import type * as z from "zod/mini"

export type Theme = z.output<typeof themeSchema>
