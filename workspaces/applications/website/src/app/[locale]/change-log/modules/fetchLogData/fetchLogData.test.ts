import { afterEach, describe, expect, it, vi } from "vitest"

import { fetchLogData } from "./fetchLogData.ts"
import { fetchCommits } from "./modules/fetchCommits/fetchCommits.ts"
import { fetchReleases } from "./modules/fetchReleases/fetchReleases.ts"

import type { LogData } from "../../../../../types/LogData/LogData.ts"

// 取得処理そのものは切り出し先の責務のため、ここでは振り分けだけを検証する
vi.mock(import("./modules/fetchCommits/fetchCommits.ts"), () => ({
  fetchCommits: vi.fn<typeof fetchCommits>(),
}))
vi.mock(import("./modules/fetchReleases/fetchReleases.ts"), () => ({
  fetchReleases: vi.fn<typeof fetchReleases>(),
}))

const COMMITS_RESULT = { logs: [], relations: { next: "commits" } } as const satisfies LogData
const RELEASES_RESULT = { logs: [], relations: { next: "releases" } } as const satisfies LogData

describe(fetchLogData, () => {
  afterEach(() => {
    vi.resetAllMocks()
  })

  describe("logType が commits のとき", () => {
    it("fetchCommits に packageName と page を渡し、その結果を返す", async () => {
      expect.hasAssertions()

      vi.mocked(fetchCommits).mockResolvedValue(COMMITS_RESULT)

      await expect(
        fetchLogData({ logType: "commits", packageName: "oxlint-config", page: 2 }),
      ).resolves.toBe(COMMITS_RESULT)
      expect(fetchCommits).toHaveBeenCalledExactlyOnceWith({
        packageName: "oxlint-config",
        page: 2,
      })
      expect(fetchReleases).not.toHaveBeenCalled()
    })
  })

  describe("logType が releases のとき", () => {
    it("fetchReleases に packageName と page を渡し、その結果を返す", async () => {
      expect.hasAssertions()

      vi.mocked(fetchReleases).mockResolvedValue(RELEASES_RESULT)

      await expect(
        fetchLogData({ logType: "releases", packageName: "oxlint-config", page: 2 }),
      ).resolves.toBe(RELEASES_RESULT)
      expect(fetchReleases).toHaveBeenCalledExactlyOnceWith({
        packageName: "oxlint-config",
        page: 2,
      })
      expect(fetchCommits).not.toHaveBeenCalled()
    })
  })

  describe("logType が未指定のとき", () => {
    it("commits として扱い、fetchCommits の結果を返す", async () => {
      expect.hasAssertions()

      vi.mocked(fetchCommits).mockResolvedValue(COMMITS_RESULT)

      await expect(
        fetchLogData({ logType: undefined, packageName: undefined, page: 1 }),
      ).resolves.toBe(COMMITS_RESULT)
      expect(fetchCommits).toHaveBeenCalledExactlyOnceWith({ packageName: undefined, page: 1 })
      expect(fetchReleases).not.toHaveBeenCalled()
    })
  })
})
