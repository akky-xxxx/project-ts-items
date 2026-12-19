import { setupServer } from "msw/node"
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest"

import { TagsDocument } from "../../generated/gitHubGraphql/graphql.ts"
import { gitHubGraphqlFetch } from "../../utilities/gitHubGraphqlFetch/gitHubGraphqlFetch.ts"
import { gitHubGraphqlHandlers } from "./gitHubGraphqlHandlers.ts"

vi.mock(import("server-only"), () => ({}))

// リクエスト先とモックのハンドラを既定の GraphQL API に固定し、実行環境の GITHUB_GRAPHQL_URL に依存させない。
// gitHubGraphqlHandlers は import 時にリクエスト先を決めるため、import より前に設定する
const { originalGitHubGraphqlUrl } = vi.hoisted(() => {
  const original = process.env.GITHUB_GRAPHQL_URL
  vi.stubEnv("GITHUB_GRAPHQL_URL", "")
  return { originalGitHubGraphqlUrl: original }
})
const ORIGINAL_GITHUB_API_TOKEN = process.env.GITHUB_API_TOKEN
const server = setupServer(...gitHubGraphqlHandlers)

describe(gitHubGraphqlFetch, () => {
  beforeAll(() => {
    server.listen({ onUnhandledFrame: "error" })
  })

  // 実行環境の GITHUB_API_TOKEN をモックへのリクエストに載せないよう、未設定扱いにする
  beforeEach(() => {
    vi.stubEnv("GITHUB_API_TOKEN", "")
  })

  afterEach(() => {
    vi.stubEnv("GITHUB_API_TOKEN", ORIGINAL_GITHUB_API_TOKEN)
  })

  afterAll(() => {
    server.close()
    vi.stubEnv("GITHUB_GRAPHQL_URL", originalGitHubGraphqlUrl)
  })

  it("モックのハンドラでは、Tags クエリに対して名前の末尾に -mock を付けたタグを1ページで返す", async () => {
    expect.hasAssertions()
    await expect(
      gitHubGraphqlFetch(TagsDocument, {
        after: null,
        name: "repo",
        owner: "owner",
        query: "oxlint-config",
      }),
    ).resolves.toMatchObject({
      repository: {
        refs: {
          nodes: [
            { name: "oxlint-config-v1.0.0-mock" },
            { name: "oxlint-config-v1.1.0-mock" },
            { name: "oxlint-config-v2.0.0-mock" },
          ],
          pageInfo: { hasNextPage: false },
        },
      },
    })
  })
})
