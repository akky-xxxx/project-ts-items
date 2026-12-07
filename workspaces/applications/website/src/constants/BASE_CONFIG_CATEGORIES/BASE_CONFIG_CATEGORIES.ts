import type { Category } from "../../components/page/OxlintConfigBaseConfigRules/Category/Category.ts"

export const BASE_CONFIG_CATEGORIES = [
  "eslint",
  "typescript",
  "unicorn",
  "import",
  "oxc",
] as const satisfies Category[]
