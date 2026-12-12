import { GITHUB_GRAPHQL_DEFAULT_URL } from "../../constants/GITHUB_GRAPHQL_DEFAULT_URL/GITHUB_GRAPHQL_DEFAULT_URL.ts"

/**
 * @description
 * GitHub GraphQL API のリクエスト先を返す。
 * 環境変数 GITHUB_GRAPHQL_URL が未設定または空文字のときは、既定値を返す。
 * リクエストのたびに呼ぶため、起動時の環境変数で切り替えられる
 */
export const getGitHubGraphqlUrl = (): string => {
  const url = process.env.GITHUB_GRAPHQL_URL
  if (url === undefined || url === "") {
    return GITHUB_GRAPHQL_DEFAULT_URL
  }
  return url
}
