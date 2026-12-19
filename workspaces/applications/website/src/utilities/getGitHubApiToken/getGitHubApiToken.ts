/**
 * @description
 * GitHub API(REST / GraphQL)の認証トークンを、環境変数 GITHUB_API_TOKEN から返す。
 * 未設定または空文字のときは undefined を返す
 */
export const getGitHubApiToken = (): string | undefined => {
  const token = process.env.GITHUB_API_TOKEN
  if (token === undefined || token === "") {
    return undefined
  }
  return token
}
