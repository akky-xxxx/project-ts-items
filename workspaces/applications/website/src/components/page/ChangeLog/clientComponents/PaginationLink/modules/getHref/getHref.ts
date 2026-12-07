import type { ChangeLogQueryKey } from "../../../../../../../types/ChangeLogQueryKey/ChangeLogQueryKey.ts"
import type { ReadonlyURLSearchParams } from "next/dist/client/components/readonly-url-search-params"

const PAGE_KEY = "page" satisfies ChangeLogQueryKey

type Input = {
  page: string
  pathname: string
  searchParametersHookResult: ReadonlyURLSearchParams
}
type GetHref = (input: Input) => string

export const getHref: GetHref = (input) => {
  const { page, pathname, searchParametersHookResult } = input
  const searchParameters = new URLSearchParams(searchParametersHookResult)
  searchParameters.set(PAGE_KEY, page)
  return [pathname, searchParameters.toString()].join("?")
}
