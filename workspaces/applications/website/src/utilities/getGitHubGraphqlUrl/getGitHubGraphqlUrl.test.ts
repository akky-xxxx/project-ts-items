import { afterEach, describe, expect, it, vi } from "vitest"

import { getGitHubGraphqlUrl } from "./getGitHubGraphqlUrl.ts"

const ORIGINAL_GITHUB_GRAPHQL_URL = process.env.GITHUB_GRAPHQL_URL

describe(getGitHubGraphqlUrl, () => {
  afterEach(() => {
    vi.stubEnv("GITHUB_GRAPHQL_URL", ORIGINAL_GITHUB_GRAPHQL_URL)
  })

  it.each([
    ["未設定", undefined],
    ["空文字", ""],
  ])(
    "環境変数 GITHUB_GRAPHQL_URL が%sのとき、GitHub GraphQL API の既定のリクエスト先を返す",
    (_, value) => {
      vi.stubEnv("GITHUB_GRAPHQL_URL", value)

      expect(getGitHubGraphqlUrl()).toBe("https://api.github.com/graphql")
    },
  )

  it("環境変数 GITHUB_GRAPHQL_URL が設定されているとき、その値を返す", () => {
    vi.stubEnv("GITHUB_GRAPHQL_URL", "https://github.example.com/api/graphql")

    expect(getGitHubGraphqlUrl()).toBe("https://github.example.com/api/graphql")
  })
})
