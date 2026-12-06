import { extractRelation } from "./modules/extractRelation/extractRelation.ts"

import type { PaginationRelation } from "../../../../../../../../../../../types/PaginationRelation/PaginationRelation.ts"

export const parseRelation = (input: string | undefined): PaginationRelation | undefined => {
  const relation = extractRelation(input) ?? ""
  switch (relation) {
    case "first" satisfies PaginationRelation: {
      return relation
    }
    case "last" satisfies PaginationRelation: {
      return relation
    }
    case "next" satisfies PaginationRelation: {
      return relation
    }
    case "prev" satisfies PaginationRelation: {
      return relation
    }
    default: {
      return undefined
    }
  }
}
