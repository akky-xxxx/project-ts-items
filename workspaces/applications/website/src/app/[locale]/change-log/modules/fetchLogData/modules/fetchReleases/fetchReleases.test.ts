import { notFound } from "next/navigation"
import { afterEach, describe, expect, it, vi } from "vitest"

import { fetchReleases } from "./fetchReleases.ts"
import { fetchCachedTags } from "./modules/fetchCachedTags/fetchCachedTags.ts"

// タグの取得とキャッシュは fetchCachedTags の責務のため、ここでは取得結果の並べ替え・ページ分け・失敗時の扱いだけを検証する
vi.mock(import("./modules/fetchCachedTags/fetchCachedTags.ts"), () => ({
  fetchCachedTags: vi.fn<typeof fetchCachedTags>(),
}))
vi.mock(import("next/navigation"), () => ({
  notFound: vi.fn<typeof notFound>(() => {
    throw new Error("notFound")
  }),
}))

const TAG_COUNT = 11
const DATE = "2026-01-01T00:00:00Z"
// 昇順(v1.0.0 〜 v1.10.0)の11件。1ページ目に10件、2ページ目に1件になる
const TAGS = Array.from({ length: TAG_COUNT }, (_, index) => ({
  date: DATE,
  name: `oxlint-config-v1.${index}.0`,
}))

describe(fetchReleases, () => {
  afterEach(() => {
    vi.resetAllMocks()
  })

  it("タグをバージョンの降順に並べ、指定したページの分だけ日時付きで返す", async () => {
    expect.hasAssertions()

    vi.mocked(fetchCachedTags).mockResolvedValue(TAGS)

    await expect(fetchReleases({ packageName: "oxlint-config", page: 2 })).resolves.toStrictEqual({
      logs: [
        {
          date: DATE,
          displayText: "oxlint-config-v1.0.0",
          href: "https://github.com/akky-xxxx/project-ts-items/releases/tag/oxlint-config-v1.0.0",
        },
      ],
      relations: { first: "1", last: undefined, next: undefined, prev: "1" },
    })
    expect(fetchCachedTags).toHaveBeenCalledExactlyOnceWith("oxlint-config")
  })

  it("packageName が未指定のとき、タグを取得せずに空の一覧を返す", async () => {
    expect.hasAssertions()

    await expect(fetchReleases({ packageName: undefined, page: 1 })).resolves.toMatchObject({
      logs: [],
    })
    expect(fetchCachedTags).not.toHaveBeenCalled()
  })

  it("タグの取得に失敗したとき、空の一覧をページ送り無しで返す", async () => {
    expect.hasAssertions()

    vi.mocked(fetchCachedTags).mockRejectedValue(new Error("failed"))

    await expect(fetchReleases({ packageName: "oxlint-config", page: 1 })).resolves.toStrictEqual({
      logs: [],
      relations: {},
    })
  })

  it("最終ページより後のページを指定したとき、notFound を呼ぶ", async () => {
    expect.hasAssertions()

    vi.mocked(fetchCachedTags).mockResolvedValue(TAGS)

    await expect(fetchReleases({ packageName: "oxlint-config", page: 3 })).rejects.toThrow(
      "notFound",
    )
    expect(notFound).toHaveBeenCalledExactlyOnceWith()
  })
})
