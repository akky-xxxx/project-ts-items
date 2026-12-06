import type { packageNameSchema } from "../../schemas/packageNameSchema/packageNameSchema.ts"
import type * as z from "zod/mini"

export type PackageName = z.output<typeof packageNameSchema>
