import type { categorySchema } from "../schema/categorySchema/categorySchema.ts"
import type * as z from "zod/mini"

export type Category = z.output<typeof categorySchema>
