import type { PaginationRelations } from "../../../../../../../../../types/PaginationRelations/PaginationRelations.ts"

const FIRST_PAGE = 1
const SIBLING_STEP = 1

type Input = {
  allPages: number
  page: number
}
type GetRelations = (input: Input) => PaginationRelations

export const getRelations: GetRelations = (input) => {
  const { allPages, page } = input
  const isFirstPage = page <= FIRST_PAGE
  const isLastPage = page >= allPages

  return {
    first: isFirstPage ? undefined : FIRST_PAGE.toString(),
    last: isLastPage ? undefined : allPages.toString(),
    next: isLastPage ? undefined : (page + SIBLING_STEP).toString(),
    prev: isFirstPage ? undefined : (page - SIBLING_STEP).toString(),
  }
}
