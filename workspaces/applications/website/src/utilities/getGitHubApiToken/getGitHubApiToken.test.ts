import { afterEach, describe, expect, it, vi } from "vitest"

import { getGitHubApiToken } from "./getGitHubApiToken.ts"

const ORIGINAL_GITHUB_API_TOKEN = process.env.GITHUB_API_TOKEN

describe(getGitHubApiToken, () => {
  afterEach(() => {
    vi.stubEnv("GITHUB_API_TOKEN", ORIGINAL_GITHUB_API_TOKEN)
  })

  it.each([
    ["未設定", undefined],
    ["空文字", ""],
  ])("環境変数 GITHUB_API_TOKEN が%sのとき、undefined を返す", (_, value) => {
    vi.stubEnv("GITHUB_API_TOKEN", value)

    expect(getGitHubApiToken()).toBeUndefined()
  })

  it("環境変数 GITHUB_API_TOKEN が設定されているとき、その値を返す", () => {
    vi.stubEnv("GITHUB_API_TOKEN", "test-token")

    expect(getGitHubApiToken()).toBe("test-token")
  })
})
