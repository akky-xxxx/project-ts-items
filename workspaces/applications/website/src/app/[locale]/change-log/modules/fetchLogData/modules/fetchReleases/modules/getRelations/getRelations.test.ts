import { describe, expect, it } from "vitest"

import { getRelations } from "./getRelations.ts"

describe(getRelations, () => {
  it("全1ページの場合、いずれのページへの導線も返さない", () => {
    expect(getRelations({ allPages: 1, page: 1 })).toStrictEqual({
      first: undefined,
      last: undefined,
      next: undefined,
      prev: undefined,
    })
  })

  it("全0ページ(該当0件)の1ページ目の場合、いずれのページへの導線も返さない", () => {
    expect(getRelations({ allPages: 0, page: 1 })).toStrictEqual({
      first: undefined,
      last: undefined,
      next: undefined,
      prev: undefined,
    })
  })

  describe("全3ページの場合", () => {
    it("1ページ目では、次のページと最後のページだけを返す", () => {
      expect(getRelations({ allPages: 3, page: 1 })).toStrictEqual({
        first: undefined,
        last: "3",
        next: "2",
        prev: undefined,
      })
    })

    it("2ページ目では、すべてのページへの導線を返す", () => {
      expect(getRelations({ allPages: 3, page: 2 })).toStrictEqual({
        first: "1",
        last: "3",
        next: "3",
        prev: "1",
      })
    })

    it("3ページ目では、最初のページと前のページだけを返す", () => {
      expect(getRelations({ allPages: 3, page: 3 })).toStrictEqual({
        first: "1",
        last: undefined,
        next: undefined,
        prev: "2",
      })
    })
  })
})
