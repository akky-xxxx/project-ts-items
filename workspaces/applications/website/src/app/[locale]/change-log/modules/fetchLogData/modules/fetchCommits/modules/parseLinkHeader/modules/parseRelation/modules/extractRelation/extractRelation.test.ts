import { describe, expect, it } from "vitest"

import { extractRelation } from "./extractRelation.ts"

describe(extractRelation, () => {
  it.each([
    ['rel="next"', "next"],
    ['rel="unknown"', "unknown"],
  ])("%o のとき、%o を返す", (value, expected) => {
    expect(extractRelation(value)).toBe(expected)
  })

  it.each([
    ["undefined", undefined],
    ["空文字", ""],
    ["大文字の relation", 'rel="NEXT"'],
    ["relation が空", 'rel=""'],
    ["rel= が無い relation", "next"],
    ["引用符で囲まれていない relation", "rel=next"],
    ["rel= の前に別の文字列がある", 'foo rel="next"'],
    ["rel= の後に別の文字列がある", 'rel="next" foo'],
  ])("%s(%o)のとき、undefined を返す", (_, value) => {
    expect(extractRelation(value)).toBeUndefined()
  })
})
