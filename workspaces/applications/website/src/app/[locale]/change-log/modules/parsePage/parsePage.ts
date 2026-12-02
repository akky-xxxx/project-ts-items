import { isValidNumber } from "../../../../../utilities/isValidNumber/isValidNumber.ts"

export const parsePage = (input: string | undefined): number | undefined => {
  if (input === undefined) {
    return undefined
  }

  return isValidNumber(input) ? Number(input) : undefined
}
