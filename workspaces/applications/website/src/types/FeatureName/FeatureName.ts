import type { featureFlagSchema } from "@ts-items/feature-flags/website"
import type * as z from "zod/mini"

export type FeatureName = keyof z.output<typeof featureFlagSchema>
