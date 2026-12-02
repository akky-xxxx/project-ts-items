import { isValidNumber } from "../../../../../../../utilities/isValidNumber/isValidNumber.ts"

const START_SLICE_POSITION = 1
const END_SLICE_POSITION = -1

export const parseQueryParameters = (input: string | undefined): string | undefined => {
  if (input === undefined) {
    return undefined
  }
  const url = new URL(input.slice(START_SLICE_POSITION, END_SLICE_POSITION))
  const page = url.searchParams.get("page") ?? ""

  return isValidNumber(page) ? page : undefined
}
