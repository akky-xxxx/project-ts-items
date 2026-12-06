import { describe, expect, it } from "vitest"

import { parseLinkHeader } from "./parseLinkHeader.ts"

const BASE_URL = "https://api.github.com/repositories/1/commits"

describe(parseLinkHeader, () => {
  it("null のとき、空のオブジェクトを返す", () => {
    expect(parseLinkHeader(null)).toStrictEqual({})
  })

  it.each([
    ["空文字", ""],
    ["空白のみ", "  "],
  ])("%s(%o)のとき、空のオブジェクトを返す", (_, value) => {
    expect(parseLinkHeader(value)).toStrictEqual({})
  })

  it("単一の要素のとき、relation をキー・page を値とするオブジェクトを返す", () => {
    expect(parseLinkHeader(`<${BASE_URL}?page=2>; rel="next"`)).toStrictEqual({ next: "2" })
  })

  it("カンマ区切りの複数の要素のとき、すべての relation と page を1つのオブジェクトにまとめる", () => {
    const input = [
      `<${BASE_URL}?page=1>; rel="prev"`,
      `<${BASE_URL}?page=3>; rel="next"`,
      `<${BASE_URL}?page=5>; rel="last"`,
      `<${BASE_URL}?page=1>; rel="first"`,
    ].join(", ")

    expect(parseLinkHeader(input)).toStrictEqual({
      first: "1",
      last: "5",
      next: "3",
      prev: "1",
    })
  })

  it("区切り文字の前後に空白があるとき、空白を除いて解釈する", () => {
    const input = `  <${BASE_URL}?page=2>  ;  rel="next"  ,  <${BASE_URL}?page=5>  ;  rel="last"  `

    expect(parseLinkHeader(input)).toStrictEqual({ last: "5", next: "2" })
  })

  it.each([
    ["relation を解釈できない要素", `<${BASE_URL}?page=9>; rel="unknown"`],
    ["page を解釈できない要素", `<${BASE_URL}?per_page=9>; rel="first"`],
    ["セミコロン以降が無い要素", `<${BASE_URL}?page=9>`],
  ])("%s は除き、残りの要素だけでオブジェクトを返す", (_, invalidEntry) => {
    const input = [invalidEntry, `<${BASE_URL}?page=2>; rel="next"`].join(", ")

    expect(parseLinkHeader(input)).toStrictEqual({ next: "2" })
  })

  it("すべての要素を解釈できないとき、空のオブジェクトを返す", () => {
    const input = [
      `<${BASE_URL}?page=1>; rel="unknown"`,
      `<${BASE_URL}?per_page=1>; rel="next"`,
    ].join(", ")

    expect(parseLinkHeader(input)).toStrictEqual({})
  })
})
