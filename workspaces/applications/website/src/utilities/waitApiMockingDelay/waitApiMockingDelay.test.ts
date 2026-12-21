import { afterEach, describe, expect, it, vi } from "vitest"

import { waitApiMockingDelay } from "./waitApiMockingDelay.ts"

const ORIGINAL_API_MOCKING_DELAY = process.env.API_MOCKING_DELAY
const TIMEOUT_MS = 100

/**
 * TIMEOUT_MS 以内に waitApiMockingDelay が解決すれば resolved、しなければ pending を返す。
 * 失敗した場合は、そのまま失敗として返す
 */
const getSettlementInTime = async (): Promise<"pending" | "resolved"> =>
  Promise.race([
    waitApiMockingDelay().then(() => "resolved" as const),
    new Promise<"pending">((resolve) => {
      setTimeout(() => {
        resolve("pending")
      }, TIMEOUT_MS)
    }),
  ])

describe(waitApiMockingDelay, () => {
  afterEach(() => {
    vi.stubEnv("API_MOCKING_DELAY", ORIGINAL_API_MOCKING_DELAY)
  })

  it("環境変数 API_MOCKING_DELAY が infinite のとき、解決しない", async () => {
    expect.hasAssertions()

    vi.stubEnv("API_MOCKING_DELAY", "infinite")

    await expect(getSettlementInTime()).resolves.toBe("pending")
  })

  it.each([undefined, "", "enabled", "Infinite"])(
    "環境変数 API_MOCKING_DELAY が %s のとき、すぐに解決する",
    async (apiMockingDelay) => {
      expect.hasAssertions()

      vi.stubEnv("API_MOCKING_DELAY", apiMockingDelay)

      await expect(getSettlementInTime()).resolves.toBe("resolved")
    },
  )
})
