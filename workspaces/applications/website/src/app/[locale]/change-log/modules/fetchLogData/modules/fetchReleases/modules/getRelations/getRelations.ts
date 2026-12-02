import type { Relations } from "../../../../../../../../../components/page/ChangeLog/types.ts"

const FIRST_PAGE = 1
const SIBLING_STEP = 1

type Input = {
  allPages: number
  page: number
}
type GetRelations = (input: Input) => Relations

export const getRelations: GetRelations = (input) => {
  const { allPages, page } = input

  return {
    first: page === FIRST_PAGE ? undefined : FIRST_PAGE.toString(),
    last: page > allPages - SIBLING_STEP ? undefined : allPages.toString(),
    next: page + SIBLING_STEP <= allPages ? (page + SIBLING_STEP).toString() : undefined,
    prev: page - SIBLING_STEP < FIRST_PAGE ? undefined : (page - SIBLING_STEP).toString(),
  }
}
