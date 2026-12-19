import { describe, expect, it } from "vitest"

import { getReleaseTag } from "./getReleaseTag.ts"

const NAME = "oxlint-config-v1.0.0"
const DATE = "2026-01-01T00:00:00Z"

describe(getReleaseTag, () => {
  it("commit を指す(lightweight の)タグのとき、タグ名と commit の日時を返す", () => {
    expect(getReleaseTag({ name: NAME, target: { committedDate: DATE } })).toStrictEqual({
      date: DATE,
      name: NAME,
    })
  })

  it("annotated tag のとき、その先の commit の日時を返す", () => {
    expect(
      getReleaseTag({ name: NAME, target: { target: { committedDate: DATE } } }),
    ).toStrictEqual({ date: DATE, name: NAME })
  })

  it.each([
    ["ref が null のとき", null],
    ["target が null のとき", { name: NAME, target: null }],
    ["target が commit 以外のとき", { name: NAME, target: {} }],
    ["annotated tag の先が commit 以外のとき", { name: NAME, target: { target: {} } }],
  ] as const)("%s、undefined を返す", (_, node) => {
    expect(getReleaseTag(node)).toBeUndefined()
  })
})
