const relationRegExp = /^rel="(?<relation>[a-z]+)"$/u

export const extractRelation = (input: string | undefined): string | undefined =>
  relationRegExp.exec(input ?? "")?.groups?.relation
