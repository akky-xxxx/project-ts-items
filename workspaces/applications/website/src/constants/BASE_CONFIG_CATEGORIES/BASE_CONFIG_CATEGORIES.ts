import type { OxlintCategory } from "../../types/OxlintCategory/OxlintCategory.ts"

export const BASE_CONFIG_CATEGORIES = [
  "eslint",
  "typescript",
  "unicorn",
  "import",
  "oxc",
] as const satisfies OxlintCategory[]
