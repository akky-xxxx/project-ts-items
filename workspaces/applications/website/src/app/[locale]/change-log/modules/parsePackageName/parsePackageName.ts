import { packageNameSchema } from "../../../../../schemas/packageNameSchema/packageNameSchema.ts"

import type { PackageName } from "../../../../../types/PackageName/PackageName.ts"

export const parsePackageName = (input: string | undefined): PackageName | undefined => {
  try {
    return packageNameSchema.parse(input)
  } catch {
    return undefined
  }
}
