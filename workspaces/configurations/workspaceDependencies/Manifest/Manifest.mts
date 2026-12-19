import type { manifestSchema } from "../manifestSchema/manifestSchema.mts"
import type * as z from "zod"

export type Manifest = z.infer<typeof manifestSchema>
