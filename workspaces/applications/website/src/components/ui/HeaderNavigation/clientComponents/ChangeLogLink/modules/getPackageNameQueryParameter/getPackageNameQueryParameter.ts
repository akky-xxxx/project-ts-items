import { PACKAGE_MASTER } from "../../../../../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"

const PACKAGE_NAMES = Object.keys(PACKAGE_MASTER)
const regExp = new RegExp(`^/packages/(?<packageName>${PACKAGE_NAMES.join("|")})/$`, "u")

export const getPackageNameQueryParameter = (input: string): string | undefined => {
  const matchResult = regExp.exec(input)
  if (
    matchResult === null ||
    matchResult.groups === undefined ||
    matchResult.groups.packageName === undefined
  ) {
    return undefined
  }
  return matchResult.groups.packageName
}
