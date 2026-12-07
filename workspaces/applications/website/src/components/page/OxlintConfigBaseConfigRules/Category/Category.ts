import type { oxlintCategorySchema } from "../schema/oxlintCategorySchema/oxlintCategorySchema.ts"
import type * as z from "zod/mini"

export type Category = z.output<typeof oxlintCategorySchema>
