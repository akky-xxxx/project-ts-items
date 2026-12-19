import { baseConfig } from "@ts-items/oxlint-config"

import { FIRST_CHARACTER_INDEX } from "../../constants/FIRST_CHARACTER_INDEX/FIRST_CHARACTER_INDEX.ts"
import { oxlintCategorySchema } from "../../schemas/oxlintCategorySchema/oxlintCategorySchema.ts"
import { parseRuleConfiguration } from "../parseRuleConfiguration/parseRuleConfiguration.ts"

import type { OxlintCategory } from "../../types/OxlintCategory/OxlintCategory.ts"

const allRules = Object.keys(baseConfig.rules).map((ruleName) =>
  parseRuleConfiguration(baseConfig.rules, ruleName),
)
type OxlintConfigBaseRuleDetailsRecord = Record<OxlintCategory, typeof allRules>
type CreateBaseConfigRuleDetails = () => OxlintConfigBaseRuleDetailsRecord

/** reduce で破壊的に push するため、呼び出しごとに新しい object を作る */
const createInitialValue = (): OxlintConfigBaseRuleDetailsRecord => ({
  eslint: [],
  import: [],
  oxc: [],
  typescript: [],
  unicorn: [],
})

export const createBaseConfigRuleDetails: CreateBaseConfigRuleDetails = () =>
  allRules.reduce<OxlintConfigBaseRuleDetailsRecord>((previousValue, currentValue) => {
    const category = currentValue.ruleName.slice(
      FIRST_CHARACTER_INDEX,
      currentValue.ruleName.indexOf("/"),
    )

    const parsedResult = oxlintCategorySchema.safeParse(category)

    if (parsedResult.success) {
      previousValue[parsedResult.data].push(currentValue)
    }

    return previousValue
  }, createInitialValue())
