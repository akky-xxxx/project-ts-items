import { http, HttpResponse } from "msw"
import { setupServer } from "msw/node"
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest"

import { TagsDocument } from "../../generated/gitHubGraphql/graphql.ts"
import { gitHubGraphqlFetch } from "./gitHubGraphqlFetch.ts"

import type { HttpResponseResolver, ResponseResolver } from "msw"

vi.mock(import("server-only"), () => ({}))

/** ハンドラを登録するリクエスト先。実行環境の GITHUB_GRAPHQL_URL を引き継がないよう、各テストの開始時に環境変数もこの値にする */
const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql"
const CUSTOM_GITHUB_GRAPHQL_URL = "https://github.example.com/api/graphql"
const ORIGINAL_GITHUB_API_TOKEN = process.env.GITHUB_API_TOKEN
const ORIGINAL_GITHUB_GRAPHQL_URL = process.env.GITHUB_GRAPHQL_URL
const VARIABLES = { after: null, name: "repo", owner: "owner", query: "oxlint-config" }

/** 受け取ったリクエストの URL・メソッド・ヘッダー・body を、そのまま data として返す */
const echoResolver: ResponseResolver = async (info) =>
  HttpResponse.json({
    data: {
      body: await info.request.json(),
      headers: Object.fromEntries(info.request.headers),
      method: info.request.method,
      url: info.request.url,
    },
  })
const server = setupServer(
  http.post(GITHUB_GRAPHQL_URL, echoResolver),
  http.post(CUSTOM_GITHUB_GRAPHQL_URL, echoResolver),
)

/** 送ったリクエストを取得する */
const fetchSentRequest = async (): Promise<unknown> => gitHubGraphqlFetch(TagsDocument, VARIABLES)

/** 応答を resolver に差し替えて取得する */
const fetchWith = async (resolver: HttpResponseResolver): Promise<unknown> => {
  server.use(http.post(GITHUB_GRAPHQL_URL, resolver))
  return gitHubGraphqlFetch(TagsDocument, VARIABLES)
}

describe(gitHubGraphqlFetch, () => {
  beforeAll(() => {
    server.listen({ onUnhandledFrame: "error" })
  })

  beforeEach(() => {
    vi.stubEnv("GITHUB_GRAPHQL_URL", GITHUB_GRAPHQL_URL)
  })

  afterEach(() => {
    server.resetHandlers()
    vi.stubEnv("GITHUB_API_TOKEN", ORIGINAL_GITHUB_API_TOKEN)
    vi.stubEnv("GITHUB_GRAPHQL_URL", ORIGINAL_GITHUB_GRAPHQL_URL)
  })

  afterAll(() => {
    server.close()
  })

  it("クエリと variables を JSON の body にして POST で送る", async () => {
    expect.hasAssertions()
    await expect(fetchSentRequest()).resolves.toMatchObject({
      body: { query: TagsDocument.toString(), variables: VARIABLES },
      headers: { "content-type": "application/json" },
      method: "POST",
      url: GITHUB_GRAPHQL_URL,
    })
  })

  it("環境変数 GITHUB_GRAPHQL_URL・GITHUB_API_TOKEN が設定されているとき、そのリクエスト先に Bearer で Authorization を付けて送る", async () => {
    expect.hasAssertions()

    vi.stubEnv("GITHUB_GRAPHQL_URL", CUSTOM_GITHUB_GRAPHQL_URL)
    vi.stubEnv("GITHUB_API_TOKEN", "test-token")

    await expect(fetchSentRequest()).resolves.toMatchObject({
      headers: { authorization: "Bearer test-token" },
      url: CUSTOM_GITHUB_GRAPHQL_URL,
    })
  })

  it.each([
    ["未設定", undefined],
    ["空文字", ""],
  ])("環境変数 GITHUB_API_TOKEN が%sのとき、Authorization を付けない", async (_, value) => {
    expect.hasAssertions()

    vi.stubEnv("GITHUB_API_TOKEN", value)

    await expect(fetchSentRequest()).resolves.not.toHaveProperty(["headers", "authorization"])
  })

  it.each([
    ["200 以外のとき", () => HttpResponse.json({ message: "Bad credentials" }, { status: 401 })],
    ["errors を含むとき", () => HttpResponse.json({ data: { repository: null }, errors: [{}] })],
    ["data が null のとき", () => HttpResponse.json({ data: null })],
  ])("応答が %s、undefined を返す", async (_, resolver) => {
    expect.hasAssertions()
    await expect(fetchWith(resolver)).resolves.toBeUndefined()
  })
})
