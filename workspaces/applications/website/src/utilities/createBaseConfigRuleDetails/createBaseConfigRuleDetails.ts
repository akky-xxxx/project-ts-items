import { baseConfig } from "@ts-items/oxlint-config"

import { oxlintCategorySchema } from "../../components/page/OxlintConfigBaseConfigRules/schema/oxlintCategorySchema/oxlintCategorySchema.ts"
import { parseRuleConfiguration } from "../parseRuleConfiguration/parseRuleConfiguration.ts"

import type { OxlintCategory } from "../../components/page/OxlintConfigBaseConfigRules/OxlintCategory/OxlintCategory.ts"

const FIRST_CHARACTER_INDEX = 0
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
