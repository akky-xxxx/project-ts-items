import type { changeLogQueryKeySchema } from "../../../../../../../schemas/changeLogQueryKeySchema/changeLogQueryKeySchema.ts"
import type * as z from "zod/mini"

const PAGE_KEY = "page" satisfies z.output<typeof changeLogQueryKeySchema>

type Input = {
  newValue: string
  pathname: string
  searchParams: string
  updateTargetKey: z.output<typeof changeLogQueryKeySchema>
}
export const createReplacePath = (input: Input) => {
  const { newValue, pathname, searchParams, updateTargetKey } = input
  const parameters = new URLSearchParams(searchParams)
  parameters.delete(PAGE_KEY)
  parameters.set(updateTargetKey, newValue)
  return [pathname, parameters.toString()].join("?")
}
