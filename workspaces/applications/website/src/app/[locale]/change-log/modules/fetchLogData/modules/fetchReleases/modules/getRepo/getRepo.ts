import type { PackageName } from "../../../../../../../../../types/PackageName/PackageName.ts"

type Input = {
  packageName: PackageName | undefined
}
type GetRepo = (input: Input) => `tags/${string}`

export const getRepo: GetRepo = (input) => {
  const { packageName } = input
  if (packageName === undefined) {
    return "tags/unknown"
  }

  return `tags/${packageName}`
}
