import type { categorySchema } from "../../components/page/OxlintConfigBaseConfigRules/schema/categorySchema/categorySchema.ts"
import type * as z from "zod/mini"

type Category = z.output<typeof categorySchema>

export const BASE_CONFIG_CATEGORIES = [
  "eslint",
  "typescript",
  "unicorn",
  "import",
  "oxc",
] as const satisfies Category[]
