import { HttpResponse } from "msw"
import { graphql } from "msw/graphql"

import { getGitHubGraphqlUrl } from "../../utilities/getGitHubGraphqlUrl/getGitHubGraphqlUrl.ts"
import { MOCK_TAGS } from "./modules/MOCK_TAGS/MOCK_TAGS.ts"

/**
 * @description
 * GitHub GraphQL API のモック。variables を問わず、末尾に -mock を付けたタグを返す(実際の結果と見分けるため)。
 * リクエスト先は、gitHubGraphqlFetch と同じく環境変数 GITHUB_GRAPHQL_URL に合わせる
 */
export const gitHubGraphqlHandlers = [
  graphql.link(getGitHubGraphqlUrl()).query("Tags", () => HttpResponse.json({ data: MOCK_TAGS })),
]
