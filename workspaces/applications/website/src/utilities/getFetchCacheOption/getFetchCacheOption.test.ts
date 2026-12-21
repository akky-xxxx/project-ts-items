import { afterEach, describe, expect, it, vi } from "vitest"

import { getFetchCacheOption } from "./getFetchCacheOption.ts"

const ORIGINAL_API_MOCKING = process.env.API_MOCKING
const ORIGINAL_NODE_ENV = process.env.NODE_ENV

describe(getFetchCacheOption, () => {
  afterEach(() => {
    vi.stubEnv("API_MOCKING", ORIGINAL_API_MOCKING)
    vi.stubEnv("NODE_ENV", ORIGINAL_NODE_ENV)
  })

  it("モックに向けるとき、revalidate を含めずに cache: no-store を返す", () => {
    vi.stubEnv("NODE_ENV", "development")
    vi.stubEnv("API_MOCKING", "enabled")

    expect(getFetchCacheOption()).toStrictEqual({ cache: "no-store" })
  })

  it.each([
    ["production", "enabled"],
    ["development", undefined],
  ] as const)(
    "環境変数 NODE_ENV が %s で API_MOCKING が %s のとき、revalidate を 3600 秒にする",
    (nodeEnv, apiMocking) => {
      vi.stubEnv("NODE_ENV", nodeEnv)
      vi.stubEnv("API_MOCKING", apiMocking)

      expect(getFetchCacheOption()).toStrictEqual({ next: { revalidate: 3600 } })
    },
  )
})
