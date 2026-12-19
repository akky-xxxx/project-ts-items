import type { TagsQuery } from "../../../../generated/gitHubGraphql/graphql.ts"

/** Commit を指す(lightweight の)タグの ref を作る */
const createTagRef = (tagName: string, committedDate: string) =>
  ({
    name: tagName,
    target: { committedDate },
  }) as const

/** モックのタグ一覧(1ページで全件)。実際の結果と見分けるため、タグ名の末尾に -mock を付ける */
export const MOCK_TAGS = {
  repository: {
    refs: {
      nodes: [
        createTagRef("oxlint-config-v1.0.0-mock", "2026-01-01T00:00:00Z"),
        createTagRef("oxlint-config-v1.1.0-mock", "2026-02-01T00:00:00Z"),
        createTagRef("oxlint-config-v2.0.0-mock", "2026-03-01T00:00:00Z"),
      ],
      pageInfo: { endCursor: null, hasNextPage: false },
    },
  },
} as const satisfies TagsQuery
