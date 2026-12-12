import { describe, expect, it } from "vitest"

import { compareFetchData } from "./compareFetchData.ts"

const toFetchData = (displayText: string) => ({
  date: "2026-01-01T00:00:00Z",
  displayText,
  href: "",
})
const sortTagNames = (tagNames: string[]) =>
  tagNames
    .map(toFetchData)
    .toSorted(compareFetchData)
    .map((datum) => datum.displayText)

describe(compareFetchData, () => {
  it("バージョンの降順に並べ、同じバージョンではプレリリースを後ろに並べる", () => {
    expect(
      sortTagNames([
        "oxlint-config-v0.0.1",
        "oxlint-config-v0.0.1-alpha.1",
        "oxlint-config-v0.1.0",
        "oxlint-config-v0.2.0",
      ]),
    ).toStrictEqual([
      "oxlint-config-v0.2.0",
      "oxlint-config-v0.1.0",
      "oxlint-config-v0.0.1",
      "oxlint-config-v0.0.1-alpha.1",
    ])
  })

  it("メジャー > マイナー > パッチの優先度で比較する", () => {
    expect(
      sortTagNames([
        "oxlint-config-v0.9.9",
        "oxlint-config-v1.0.0",
        "oxlint-config-v0.10.0",
        "oxlint-config-v0.9.10",
      ]),
    ).toStrictEqual([
      "oxlint-config-v1.0.0",
      "oxlint-config-v0.10.0",
      "oxlint-config-v0.9.10",
      "oxlint-config-v0.9.9",
    ])
  })

  it("同じバージョンのプレリリース同士は、プレリリース番号の降順に並べる", () => {
    expect(
      sortTagNames([
        "oxlint-config-v0.0.1-alpha.1",
        "oxlint-config-v0.0.1-alpha.10",
        "oxlint-config-v0.0.1-alpha.2",
      ]),
    ).toStrictEqual([
      "oxlint-config-v0.0.1-alpha.10",
      "oxlint-config-v0.0.1-alpha.2",
      "oxlint-config-v0.0.1-alpha.1",
    ])
  })

  it("バージョンを解釈できないタグ名は末尾に並べる", () => {
    expect(
      sortTagNames(["unknown", "oxlint-config-v0.0.1-alpha.1", "oxlint-config-v0.1.0"]),
    ).toStrictEqual(["oxlint-config-v0.1.0", "oxlint-config-v0.0.1-alpha.1", "unknown"])
  })
})
