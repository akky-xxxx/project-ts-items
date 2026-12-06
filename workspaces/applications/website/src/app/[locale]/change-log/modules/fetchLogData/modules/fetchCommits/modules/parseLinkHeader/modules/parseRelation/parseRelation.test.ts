import { describe, expect, it } from "vitest"

import { parseRelation } from "./parseRelation.ts"

describe(parseRelation, () => {
  it.each([
    ['rel="first"', "first"],
    ['rel="last"', "last"],
    ['rel="next"', "next"],
    ['rel="prev"', "prev"],
  ])("%o のとき、%o を返す", (value, expected) => {
    expect(parseRelation(value)).toBe(expected)
  })

  it.each([
    ["relation を取り出せない", "next"],
    ["未知の relation", 'rel="unknown"'],
  ])("%s(%o)のとき、undefined を返す", (_, value) => {
    expect(parseRelation(value)).toBeUndefined()
  })
})
