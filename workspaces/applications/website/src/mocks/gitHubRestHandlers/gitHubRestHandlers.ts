import { http, HttpResponse } from "msw"

import { getGitHubRestBaseUrl } from "../../utilities/getGitHubRestBaseUrl/getGitHubRestBaseUrl.ts"
import { MOCK_COMMITS } from "./modules/MOCK_COMMITS/MOCK_COMMITS.ts"
import { MOCK_GIT_REFS } from "./modules/MOCK_GIT_REFS/MOCK_GIT_REFS.ts"

/**
 * @description
 * GitHub REST API のモック。owner・repo・ref を問わず、末尾に -mock を付けた commit・ref を返す(実際の結果と見分けるため)。
 * リクエスト先は、生成した client と同じく環境変数 GITHUB_REST_BASE_URL に合わせる
 */
export const gitHubRestHandlers = [
  http.get(`${getGitHubRestBaseUrl()}/repos/:owner/:repo/commits`, () =>
    HttpResponse.json(MOCK_COMMITS),
  ),
  // Ref は tags/xxx のようにスラッシュを含むため、ワイルドカードで受ける
  http.get(`${getGitHubRestBaseUrl()}/repos/:owner/:repo/git/matching-refs/*`, () =>
    HttpResponse.json(MOCK_GIT_REFS),
  ),
]
