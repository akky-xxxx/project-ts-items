import { http, HttpResponse } from "msw"

import { getGitHubRestBaseUrl } from "../../utilities/getGitHubRestBaseUrl/getGitHubRestBaseUrl.ts"
import { MOCK_COMMITS } from "./modules/MOCK_COMMITS/MOCK_COMMITS.ts"

/**
 * @description
 * GitHub REST API のモック。owner・repo を問わず、message の1行目の末尾に -mock を付けた commit を返す(実際の結果と見分けるため)。
 * リクエスト先は、生成した client と同じく環境変数 GITHUB_REST_BASE_URL に合わせる
 */
export const gitHubRestHandlers = [
  http.get(`${getGitHubRestBaseUrl()}/repos/:owner/:repo/commits`, () =>
    HttpResponse.json(MOCK_COMMITS),
  ),
]
