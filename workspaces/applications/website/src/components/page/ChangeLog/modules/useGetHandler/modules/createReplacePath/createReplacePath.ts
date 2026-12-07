import type { ChangeLogQueryKey } from "../../../../../../../types/ChangeLogQueryKey/ChangeLogQueryKey.ts"

const PAGE_KEY = "page" satisfies ChangeLogQueryKey

type Input = {
  newValue: string
  pathname: string
  searchParams: string
  updateTargetKey: ChangeLogQueryKey
}
export const createReplacePath = (input: Input) => {
  const { newValue, pathname, searchParams, updateTargetKey } = input
  const parameters = new URLSearchParams(searchParams)
  parameters.delete(PAGE_KEY)
  parameters.set(updateTargetKey, newValue)
  return [pathname, parameters.toString()].join("?")
}
