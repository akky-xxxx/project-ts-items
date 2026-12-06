import { describe, expect, it } from "vitest"

import { parseQueryParameters } from "./parseQueryParameters.ts"

const BASE_URL = "https://api.github.com/repositories/1/commits"

describe(parseQueryParameters, () => {
  it.each([
    ["page のみ", `<${BASE_URL}?page=2>`, "2"],
    ["page 以外のクエリパラメータもある", `<${BASE_URL}?per_page=100&page=3>`, "3"],
    ["複数桁の page", `<${BASE_URL}?page=12>`, "12"],
  ])("%s(%o)のとき、page の値を返す", (_, value, expected) => {
    expect(parseQueryParameters(value)).toBe(expected)
  })

  it.each([
    ["undefined", undefined],
    ["空文字", ""],
    ["URL として解釈できない", "<not a url>"],
    ["page が無い", `<${BASE_URL}?per_page=100>`],
    ["page が空", `<${BASE_URL}?page=>`],
    ["page が数字でない", `<${BASE_URL}?page=abc>`],
  ])("%s(%o)のとき、undefined を返す", (_, value) => {
    expect(parseQueryParameters(value)).toBeUndefined()
  })
})
