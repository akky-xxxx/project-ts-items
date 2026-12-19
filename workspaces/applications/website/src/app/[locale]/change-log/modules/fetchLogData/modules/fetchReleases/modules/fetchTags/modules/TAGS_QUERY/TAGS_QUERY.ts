import { graphql } from "../../../../../../../../../../../generated/gitHubGraphql/index.ts"

/**
 * タグを、指す commit の日時とあわせて取得するクエリ。
 * refPrefix は末尾が / でなければならないため、タグ名での絞り込みは query(部分一致)で行う。
 * annotated tag は Tag を経由して commit を指すため、その先の commit の日時も取得する
 */
export const TAGS_QUERY = graphql(`
  query Tags($owner: String!, $name: String!, $query: String!, $after: String) {
    repository(owner: $owner, name: $name) {
      refs(refPrefix: "refs/tags/", query: $query, first: 100, after: $after) {
        pageInfo {
          endCursor
          hasNextPage
        }
        nodes {
          name
          target {
            ... on Commit {
              committedDate
            }
            ... on Tag {
              target {
                ... on Commit {
                  committedDate
                }
              }
            }
          }
        }
      }
    }
  }
`)
