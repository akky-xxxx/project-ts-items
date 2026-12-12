// oxlint-disable-next-line import/no-unassigned-import -- server-only is a side-effect-only guard that keeps the token out of client bundles
import "server-only"
import { HTTP_STATUS_OK } from "../../constants/HTTP_STATUS_OK/HTTP_STATUS_OK.ts"
import { getGitHubApiToken } from "../getGitHubApiToken/getGitHubApiToken.ts"
import { getGitHubGraphqlUrl } from "../getGitHubGraphqlUrl/getGitHubGraphqlUrl.ts"

import type { TypedDocumentString } from "../../generated/gitHubGraphql/graphql.ts"

type ResponseBody<TResult> = {
  data?: TResult | null
  errors?: unknown[]
}

/** 認証ヘッダーを付ける。GraphQL API は未認証では使えない */
const buildHeaders = (): Headers => {
  const headers = new Headers({ "Content-Type": "application/json" })
  const token = getGitHubApiToken()
  if (token !== undefined) {
    headers.set("Authorization", `Bearer ${token}`)
  }
  return headers
}

/**
 * @description
 * graphql-codegen が生成したクエリを、GitHub GraphQL API(環境変数 GITHUB_GRAPHQL_URL で切り替えられる)に送る。
 * 応答が 200 以外のとき、errors を含むとき、data が無いときは undefined を返す(一部だけ取得できた結果は使わない)。
 * 応答の型 TResult は生成したクエリが指定するため、ここでは検証せずに TResult として返す
 */
export const gitHubGraphqlFetch = async <TResult, TVariables>(
  document: TypedDocumentString<TResult, TVariables>,
  variables: TVariables,
): Promise<TResult | undefined> => {
  const response = await fetch(getGitHubGraphqlUrl(), {
    body: JSON.stringify({ query: document.toString(), variables }),
    headers: buildHeaders(),
    method: "POST",
  })
  if (response.status !== HTTP_STATUS_OK) {
    return undefined
  }

  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- the generated document fixes the response type per operation
  const body = (await response.json()) as ResponseBody<TResult>
  if (body.errors !== undefined) {
    return undefined
  }
  return body.data ?? undefined
}
