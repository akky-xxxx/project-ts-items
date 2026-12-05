import type { changeLogQueryKeySchema } from "../../../../../../../schemas/changeLogQueryKeySchema/changeLogQueryKeySchema.ts"
import type { ReadonlyURLSearchParams } from "next/dist/client/components/readonly-url-search-params"
import type * as z from "zod/mini"

const PAGE_KEY = "page" satisfies z.output<typeof changeLogQueryKeySchema>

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
  return [pathname, "?", searchParameters.toString()].join("")
}
