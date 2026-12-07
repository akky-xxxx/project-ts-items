import type { oxlintCategorySchema } from "../../schemas/oxlintCategorySchema/oxlintCategorySchema.ts"
import type * as z from "zod/mini"

export type OxlintCategory = z.output<typeof oxlintCategorySchema>
