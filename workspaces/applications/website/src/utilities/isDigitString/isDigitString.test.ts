import { describe, expect, it } from "vitest"

import { isDigitString } from "./isDigitString.ts"

describe(isDigitString, () => {
  it.each([
    ["1桁", "1"],
    ["複数桁", "123"],
    ["末尾が0", "10"],
    ["先頭が0", "007"],
    ["Number の安全な整数の範囲を超える桁数", "12345678901234567890"],
  ])("%s(%o)のとき、true を返す", (_, value) => {
    expect(isDigitString(value)).toBe(true)
  })

  it.each([
    ["undefined", undefined],
    ["空文字", ""],
    ["0", "0"],
    ["0のみの複数桁", "000"],
    ["負の数", "-1"],
    ["符号付き", "+1"],
    ["小数", "1.5"],
    ["指数表記", "1e3"],
    ["先頭に空白", " 1"],
    ["末尾に空白", "1 "],
    ["末尾に改行", "1\n"],
    ["英字", "abc"],
    ["数字と英字の混在", "1a"],
    ["全角数字", "１２３"],
  ])("%s(%o)のとき、false を返す", (_, value) => {
    expect(isDigitString(value)).toBe(false)
  })
})
