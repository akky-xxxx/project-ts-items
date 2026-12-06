import { isDigitString } from "../../../../../utilities/isDigitString/isDigitString.ts"

export const parsePage = (input: string | undefined): number | undefined => {
  if (input === undefined) {
    return undefined
  }

  return isDigitString(input) ? Number(input) : undefined
}
