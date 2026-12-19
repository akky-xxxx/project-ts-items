import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { fetchTags } from "../fetchTags/fetchTags.ts"
import { fetchCachedTags } from "./fetchCachedTags.ts"

// キャッシュの保存・再利用は Next の責務のため、ここでは渡す設定と、失敗を例外にすることだけを検証する。
// unstable_cache は型引数を持つため vi.fn の型に合わず、呼び出しの記録は配列に残す
const { cacheOptionsList } = vi.hoisted(() => {
  const list: unknown[][] = []
  return { cacheOptionsList: list }
})
vi.mock(import("next/cache"), () => ({
  unstable_cache: <Callback>(callback: Callback, ...options: unknown[]): Callback => {
    cacheOptionsList.push(options)
    return callback
  },
}))
vi.mock(import("../fetchTags/fetchTags.ts"), () => ({
  fetchTags: vi.fn<typeof fetchTags>(),
}))

const ORIGINAL_GITHUB_GRAPHQL_URL = process.env.GITHUB_GRAPHQL_URL
const GITHUB_GRAPHQL_URL = "https://github.example.com/api/graphql"
const TAGS = [{ date: "2026-01-01T00:00:00Z", name: "oxlint-config-v1.0.0" }]

describe(fetchCachedTags, () => {
  beforeEach(() => {
    cacheOptionsList.length = 0
    vi.stubEnv("GITHUB_GRAPHQL_URL", GITHUB_GRAPHQL_URL)
  })

  afterEach(() => {
    vi.stubEnv("GITHUB_GRAPHQL_URL", ORIGINAL_GITHUB_GRAPHQL_URL)
  })

  it("unstable_cache に、GraphQL のリクエスト先を含むキーの一部と revalidate(3600 秒)を渡す", async () => {
    expect.hasAssertions()

    vi.mocked(fetchTags).mockResolvedValueOnce(TAGS)

    await fetchCachedTags("oxlint-config")

    expect(cacheOptionsList).toStrictEqual([
      [["fetchCachedTags", "https://github.example.com/api/graphql"], { revalidate: 3600 }],
    ])
  })

  it("環境変数 GITHUB_GRAPHQL_URL を変えたとき、変えた後のリクエスト先をキーの一部に含める", async () => {
    expect.hasAssertions()

    vi.stubEnv("GITHUB_GRAPHQL_URL", "https://other.example.com/api/graphql")
    vi.mocked(fetchTags).mockResolvedValueOnce(TAGS)

    await fetchCachedTags("oxlint-config")

    expect(cacheOptionsList).toStrictEqual([
      [["fetchCachedTags", "https://other.example.com/api/graphql"], { revalidate: 3600 }],
    ])
  })

  it("packageName のタグを1ページ目から取得し、その結果を返す", async () => {
    expect.hasAssertions()

    vi.mocked(fetchTags).mockResolvedValueOnce(TAGS)

    await expect(fetchCachedTags("oxlint-config")).resolves.toStrictEqual(TAGS)
    expect(fetchTags).toHaveBeenLastCalledWith({ after: null, packageName: "oxlint-config" })
  })

  it("タグの取得に失敗したとき、例外を投げる(unstable_cache に結果を保存させない)", async () => {
    expect.hasAssertions()

    // oxlint-disable-next-line unicorn/no-useless-undefined -- undefined is the failure result of fetchTags under test
    vi.mocked(fetchTags).mockResolvedValueOnce(undefined)

    await expect(fetchCachedTags("oxlint-config")).rejects.toThrow(
      "Failed to fetch the tags of oxlint-config",
    )
  })
})
