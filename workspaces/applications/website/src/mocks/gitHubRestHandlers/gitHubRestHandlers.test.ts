import { setupServer } from "msw/node"
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest"

import { reposListCommits } from "../../generated/gitHubRest/gitHubRest.ts"
import { gitHubRestHandlers } from "./gitHubRestHandlers.ts"

vi.mock(import("server-only"), () => ({}))

// リクエスト先とモックのハンドラを既定の REST API に固定し、実行環境の GITHUB_REST_BASE_URL に依存させない。
// gitHubRestHandlers は import 時にリクエスト先を決めるため、import より前に設定する
const { originalGitHubRestBaseUrl } = vi.hoisted(() => {
  const original = process.env.GITHUB_REST_BASE_URL
  vi.stubEnv("GITHUB_REST_BASE_URL", "")
  return { originalGitHubRestBaseUrl: original }
})
const ORIGINAL_GITHUB_API_TOKEN = process.env.GITHUB_API_TOKEN
const server = setupServer(...gitHubRestHandlers)

describe(reposListCommits, () => {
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
    vi.stubEnv("GITHUB_REST_BASE_URL", originalGitHubRestBaseUrl)
  })

  it("モックのハンドラでは、message の1行目の末尾に -mock を付けた commit を返す", async () => {
    expect.hasAssertions()
    await expect(reposListCommits("owner", "repo")).resolves.toMatchObject({
      data: [
        { commit: { message: "fix(oxlint-config): fix rule-mock\n\nbody-mock" } },
        { commit: { message: "feat(oxlint-config): add rule-mock" } },
      ],
      status: 200,
    })
  })
})
