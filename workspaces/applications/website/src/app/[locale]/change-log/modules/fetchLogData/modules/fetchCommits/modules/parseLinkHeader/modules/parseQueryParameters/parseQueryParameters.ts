import { isDigitString } from "../../../../../../../../../../../utilities/isDigitString/isDigitString.ts"

const START_SLICE_POSITION = 1
const END_SLICE_POSITION = -1

export const parseQueryParameters = (input: string | undefined): string | undefined => {
  if (input === undefined) {
    return undefined
  }
  const maybeUrl = input.slice(START_SLICE_POSITION, END_SLICE_POSITION)
  if (!URL.canParse(maybeUrl)) {
    return undefined
  }
  const page = new URL(maybeUrl).searchParams.get("page") ?? ""

  return isDigitString(page) ? page : undefined
}
