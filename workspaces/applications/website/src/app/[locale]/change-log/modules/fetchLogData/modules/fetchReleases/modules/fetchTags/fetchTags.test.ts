import { HttpResponse } from "msw"
import { graphql } from "msw/graphql"
import { setupServer } from "msw/node"
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest"

import { fetchTags } from "./fetchTags.ts"

import type { TagsQuery } from "../../../../../../../../../generated/gitHubGraphql/graphql.ts"

vi.mock(import("server-only"), () => ({}))

/** ハンドラを登録するリクエスト先。実行環境の GITHUB_GRAPHQL_URL を引き継がないよう、各テストの開始時に環境変数もこの値にする */
const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql"
const ORIGINAL_GITHUB_GRAPHQL_URL = process.env.GITHUB_GRAPHQL_URL
const ORIGINAL_GITHUB_API_TOKEN = process.env.GITHUB_API_TOKEN
const DATE = "2026-01-01T00:00:00Z"
const FIRST_PAGE_KEY = "first"

/** 1ページ分の応答を作る。endCursor が null なら最後のページ */
const createPage = (tagNames: string[], endCursor: string | null): TagsQuery => ({
  repository: {
    refs: {
      nodes: tagNames.map((tagName) => ({ name: tagName, target: { committedDate: DATE } })),
      pageInfo: { endCursor, hasNextPage: endCursor !== null },
    },
  },
})

const toReleaseTags = (names: string[]) => names.map((name) => ({ date: DATE, name }))
const FIRST_OF_TWO_PAGES = createPage(["oxlint-config-v1.0.0"], "cursor-1")
const server = setupServer()
const receivedVariables: unknown[] = []

/** After(1ページ目は FIRST_PAGE_KEY)ごとの応答を返すハンドラに差し替える。応答が無い after には 500 を返す */
const usePages = (pages: Record<string, TagsQuery>): void => {
  server.use(
    graphql.link(GITHUB_GRAPHQL_URL).query("Tags", (info) => {
      const { variables } = info
      receivedVariables.push(variables)
      const page = pages[typeof variables.after === "string" ? variables.after : FIRST_PAGE_KEY]
      return page === undefined
        ? HttpResponse.json({}, { status: 500 })
        : HttpResponse.json({ data: page })
    }),
  )
}

describe(fetchTags, () => {
  beforeAll(() => {
    server.listen({ onUnhandledFrame: "error" })
  })

  // 実行環境の GITHUB_API_TOKEN をモックへのリクエストに載せないよう、未設定扱いにする
  beforeEach(() => {
    vi.stubEnv("GITHUB_GRAPHQL_URL", GITHUB_GRAPHQL_URL)
    vi.stubEnv("GITHUB_API_TOKEN", "")
  })

  afterEach(() => {
    server.resetHandlers()
    receivedVariables.length = 0
    vi.stubEnv("GITHUB_GRAPHQL_URL", ORIGINAL_GITHUB_GRAPHQL_URL)
    vi.stubEnv("GITHUB_API_TOKEN", ORIGINAL_GITHUB_API_TOKEN)
  })

  afterAll(() => {
    server.close()
  })

  it("次のページがある間は endCursor を after に渡して取得し、全ページのタグを連結して返す", async () => {
    expect.hasAssertions()

    usePages({
      [FIRST_PAGE_KEY]: FIRST_OF_TWO_PAGES,
      "cursor-1": createPage(["oxlint-config-v2.0.0"], null),
    })

    await expect(fetchTags({ after: null, packageName: "oxlint-config" })).resolves.toStrictEqual(
      toReleaseTags(["oxlint-config-v1.0.0", "oxlint-config-v2.0.0"]),
    )
    expect(receivedVariables).toStrictEqual([
      { after: null, name: "project-ts-items", owner: "akky-xxxx", query: "oxlint-config" },
      { after: "cursor-1", name: "project-ts-items", owner: "akky-xxxx", query: "oxlint-config" },
    ])
  })

  it("タグ名が packageName で始まらないタグ(部分一致しただけのもの)を除く", async () => {
    expect.hasAssertions()

    usePages({
      [FIRST_PAGE_KEY]: createPage(["oxlint-config-v1.0.0", "my-oxlint-config-v1.0.0"], null),
    })

    await expect(fetchTags({ after: null, packageName: "oxlint-config" })).resolves.toStrictEqual(
      toReleaseTags(["oxlint-config-v1.0.0"]),
    )
  })

  it.each([
    ["1ページ目の取得に失敗した", {}],
    ["2ページ目以降の取得に失敗した", { [FIRST_PAGE_KEY]: FIRST_OF_TWO_PAGES }],
    ["repository が null で返った", { [FIRST_PAGE_KEY]: { repository: null } }],
  ])("%sとき、undefined を返す", async (_, pages) => {
    expect.hasAssertions()

    usePages(pages)

    await expect(fetchTags({ after: null, packageName: "oxlint-config" })).resolves.toBeUndefined()
  })
})
