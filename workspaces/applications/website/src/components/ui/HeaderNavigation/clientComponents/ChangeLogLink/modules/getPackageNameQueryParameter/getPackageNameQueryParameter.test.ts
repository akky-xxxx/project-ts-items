import { describe, expect, it } from "vitest"

import { getPackageNameQueryParameter } from "./getPackageNameQueryParameter.ts"

describe(getPackageNameQueryParameter, () => {
  describe("パッケージ詳細のパスのとき", () => {
    it.each([
      ["/packages/oxfmt-config/", "oxfmt-config"],
      ["/packages/oxlint-config/", "oxlint-config"],
      ["/packages/react-types/", "react-types"],
    ])("%s ならパッケージ名 %s を返すこと", (input, expected) => {
      expect(getPackageNameQueryParameter(input)).toBe(expected)
    })
  })

  describe("パッケージ詳細のパスでないとき", () => {
    it.each([
      ["/packages/unknown/", "未登録のパッケージ"],
      ["/packages/react-types", "末尾のスラッシュが無い"],
      ["/packages/react-types/foo/", "さらに下の階層"],
      ["/packages/react-types-foo/", "パッケージ名の前方一致"],
      ["/foo/packages/react-types/", "先頭が一致しない"],
      ["/packages/", "パッケージ一覧"],
    ])("%s(%s)なら undefined を返すこと", (input) => {
      expect(getPackageNameQueryParameter(input)).toBeUndefined()
    })
  })
})
