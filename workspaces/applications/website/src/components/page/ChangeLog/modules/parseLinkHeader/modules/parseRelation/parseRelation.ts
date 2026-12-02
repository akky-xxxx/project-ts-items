import type { Relation } from "../../../../types.ts"

const relationRegExp = /rel="(?<relation>[a-z]+)"/u

export const parseRelation = (input: string | undefined): Relation | undefined => {
  if (input === undefined) {
    return undefined
  }
  const relation = input.replace(relationRegExp, "$<relation>")
  switch (relation) {
    case "first" satisfies Relation: {
      return relation
    }
    case "last" satisfies Relation: {
      return relation
    }
    case "next" satisfies Relation: {
      return relation
    }
    case "prev" satisfies Relation: {
      return relation
    }
    default: {
      return undefined
    }
  }
}
