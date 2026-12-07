import type { OxlintCategory } from "../../components/page/OxlintConfigBaseConfigRules/OxlintCategory/OxlintCategory.ts"

export const BASE_CONFIG_CATEGORIES = [
  "eslint",
  "typescript",
  "unicorn",
  "import",
  "oxc",
] as const satisfies OxlintCategory[]
