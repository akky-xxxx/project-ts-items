import { setupServer } from "msw/node"
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest"

import { getPackageLatestVersion } from "../../generated/npmRegistryPackage/npmRegistryPackage.ts"
import { npmRegistryHandlers } from "./npmRegistryHandlers.ts"

// リクエスト先とモックのハンドラを既定の registry に固定し、実行環境の NPM_REGISTRY_BASE_URL に依存させない。
// npmRegistryHandlers は import 時にリクエスト先を決めるため、import より前に設定する
const { originalNpmRegistryBaseUrl } = vi.hoisted(() => {
  const original = process.env.NPM_REGISTRY_BASE_URL
  vi.stubEnv("NPM_REGISTRY_BASE_URL", "")
  return { originalNpmRegistryBaseUrl: original }
})
const ORIGINAL_API_MOCKING_DELAY = process.env.API_MOCKING_DELAY
const TIMEOUT_MS = 100
const server = setupServer(...npmRegistryHandlers)

type Settlement = "pending" | "rejected" | "resolved"

/**
 * Latest のモックへのリクエストが TIMEOUT_MS 以内にどう決着したかを返す。
 * 応答が返れば resolved、通信エラー等で失敗すれば rejected、どちらでもなければ pending を返す。
 * 決着を確定させてからリクエストを中断するため、中断による失敗は結果に含まれない
 */
const getSettlementInTime = async (): Promise<Settlement> => {
  const controller = new AbortController()
  const timer = new Promise<Settlement>((resolve) => {
    setTimeout(() => {
      resolve("pending")
    }, TIMEOUT_MS)
  })
  const response = getPackageLatestVersion("oxlint-config", { signal: controller.signal }).then(
    (): Settlement => "resolved",
    (): Settlement => "rejected",
  )
  const settlement = await Promise.race([response, timer])
  controller.abort()

  return settlement
}

describe(getPackageLatestVersion, () => {
  beforeAll(() => {
    server.listen({ onUnhandledFrame: "error" })
  })

  afterEach(() => {
    vi.stubEnv("API_MOCKING_DELAY", ORIGINAL_API_MOCKING_DELAY)
  })

  afterAll(() => {
    server.close()
    vi.stubEnv("NPM_REGISTRY_BASE_URL", originalNpmRegistryBaseUrl)
  })

  describe("npmRegistryHandlers のモック", () => {
    it("バージョンを 0.0.0-mock として返す", async () => {
      expect.hasAssertions()

      vi.stubEnv("API_MOCKING_DELAY", "")

      await expect(getPackageLatestVersion("oxlint-config")).resolves.toMatchObject({
        data: { name: "@ts-items/oxlint-config", version: "0.0.0-mock" },
        status: 200,
      })
    })

    it("環境変数 API_MOCKING_DELAY が infinite のとき、応答を返さない", async () => {
      expect.hasAssertions()

      vi.stubEnv("API_MOCKING_DELAY", "infinite")

      await expect(getSettlementInTime()).resolves.toBe("pending")
    })

    it("環境変数 API_MOCKING_DELAY が infinite 以外のとき、応答を返す", async () => {
      expect.hasAssertions()

      vi.stubEnv("API_MOCKING_DELAY", "enabled")

      await expect(getSettlementInTime()).resolves.toBe("resolved")
    })
  })
})
