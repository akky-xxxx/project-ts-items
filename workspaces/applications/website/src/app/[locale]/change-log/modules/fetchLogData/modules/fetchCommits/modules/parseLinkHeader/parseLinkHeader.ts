import { parseQueryParameters } from "./modules/parseQueryParameters/parseQueryParameters.ts"
import { parseRelation } from "./modules/parseRelation/parseRelation.ts"

import type { PaginationRelations } from "../../../../../../../../../types/PaginationRelations/PaginationRelations.ts"

const URL_INDEX = 0
const RELATION_INDEX = 1

export const parseLinkHeader = (input: string | null): PaginationRelations => {
  if (input === null) {
    return {}
  }

  return input.split(",").reduce<PaginationRelations>((previousValue, currentValue) => {
    const trimmedValues = currentValue.split(";").map((string) => string.trim())
    const maybePage = parseQueryParameters(trimmedValues.at(URL_INDEX))
    const maybeRelation = parseRelation(trimmedValues.at(RELATION_INDEX))
    if (maybeRelation === undefined || maybePage === undefined) {
      return previousValue
    }
    // 配列から単一のオブジェクトを生成するため
    // oxlint-disable-next-line eslint/no-param-reassign
    previousValue[maybeRelation] = maybePage
    return previousValue
  }, {})
}
