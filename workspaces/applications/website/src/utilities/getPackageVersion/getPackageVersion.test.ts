import { http, HttpResponse } from "msw"
import { setupServer } from "msw/node"
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest"

import { getPackageVersion } from "./getPackageVersion.ts"

import type { HttpResponseResolver } from "msw"

const ORIGINAL_API_MOCKING = process.env.API_MOCKING
const ORIGINAL_NODE_ENV = process.env.NODE_ENV
const ORIGINAL_NPM_REGISTRY_BASE_URL = process.env.NPM_REGISTRY_BASE_URL
const LATEST_URL = "https://registry.npmjs.org/@ts-items/oxlint-config/latest"
// 期待する URL 以外への GET は、実際に通信せずにネットワークエラーにする
const server = setupServer(http.get("*", () => HttpResponse.error()))

/** Latest の応答を resolver に差し替えて取得する */
const getVersionWith = async (resolver: HttpResponseResolver): Promise<string> => {
  server.use(http.get(LATEST_URL, resolver))
  return getPackageVersion("oxlint-config")
}

/**
 * リクエスト先とキャッシュの指定(real)を、実行環境の NPM_REGISTRY_BASE_URL・NODE_ENV・API_MOCKING に依存させない。
 * いずれも呼び出しのたびに読まれるため、各テストの前に設定する
 */
const fixEnv = (): void => {
  vi.stubEnv("API_MOCKING", "")
  vi.stubEnv("NODE_ENV", "development")
  vi.stubEnv("NPM_REGISTRY_BASE_URL", "")
}

/** FixEnv で固定した環境変数を元の値へ戻す */
const restoreEnv = (): void => {
  vi.stubEnv("API_MOCKING", ORIGINAL_API_MOCKING)
  vi.stubEnv("NODE_ENV", ORIGINAL_NODE_ENV)
  vi.stubEnv("NPM_REGISTRY_BASE_URL", ORIGINAL_NPM_REGISTRY_BASE_URL)
}

describe(getPackageVersion, () => {
  beforeAll(() => {
    server.listen({ onUnhandledFrame: "error" })
  })

  beforeEach(fixEnv)

  afterEach(() => {
    server.resetHandlers()
    restoreEnv()
  })

  afterAll(() => {
    server.close()
  })

  it("@ts-items/<パッケージ名>/latest を取得する", async () => {
    expect.hasAssertions()

    const requestUrls: string[] = []
    await getVersionWith(({ request }) => {
      requestUrls.push(request.url)
      return HttpResponse.json({ version: "1.2.3" })
    })

    expect(requestUrls).toStrictEqual([LATEST_URL])
  })

  it("200 が返るとき、レスポンスの version を返す", async () => {
    expect.hasAssertions()
    await expect(
      getVersionWith(() =>
        HttpResponse.json({
          dist: {
            shasum: "dummy-shasum",
            tarball: "https://registry.npmjs.org/@ts-items/oxlint-config/-/oxlint-config-1.2.3.tgz",
          },
          name: "@ts-items/oxlint-config",
          version: "1.2.3",
        }),
      ),
    ).resolves.toBe("1.2.3")
  })

  it.each([
    ["404 が返る", () => HttpResponse.json("Not Found", { status: 404 })],
    ["通信エラーになる", () => HttpResponse.error()],
    ["JSON でない応答が返る", () => HttpResponse.text("not json")],
  ])("%s とき、--- を返す", async (_, resolver) => {
    expect.hasAssertions()
    await expect(getVersionWith(resolver)).resolves.toBe("---")
  })
})

// MSW のハンドラが受け取る request.cache には fetch に渡した cache が引き継がれないため、fetch の呼び出しの引数で検証する
describe(getPackageVersion, () => {
  beforeAll(() => {
    server.listen({ onUnhandledFrame: "error" })
  })

  beforeEach(fixEnv)

  afterEach(() => {
    server.resetHandlers()
    vi.restoreAllMocks()
    restoreEnv()
  })

  afterAll(() => {
    server.close()
  })

  it.each([
    ["モックに向けるとき", "enabled", { cache: "no-store", method: "GET" }],
    ["実際の API に送るとき", "", { method: "GET", next: { revalidate: 3600 } }],
  ] as const)("%s、fetch にそのキャッシュの指定を渡す", async (_, apiMocking, expected) => {
    expect.hasAssertions()

    vi.stubEnv("API_MOCKING", apiMocking)
    const fetchSpy = vi.spyOn(globalThis, "fetch")
    await getVersionWith(() => HttpResponse.json({ version: "1.2.3" }))

    expect(fetchSpy).toHaveBeenCalledExactlyOnceWith(LATEST_URL, expected)
  })
})
