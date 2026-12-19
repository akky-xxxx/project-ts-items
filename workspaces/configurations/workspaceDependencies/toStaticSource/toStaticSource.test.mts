import { describe, expect, it } from "bun:test"
import { parseSync } from "oxc-parser"

import { toStaticSource } from "./toStaticSource.mts"

/** `value = <式>` の右辺の式を返す */
const parseExpression = (expressionText: string) => {
  const [statement] = parseSync("index.ts", `value = ${expressionText}`).program.body
  if (statement?.type !== "ExpressionStatement") {
    throw new Error("not an expression statement")
  }
  if (statement.expression.type !== "AssignmentExpression") {
    throw new Error("not an assignment expression")
  }
  return statement.expression.right
}

const STATIC_CASES = [
  ["文字列リテラル", '"@ts-items/x"'],
  ["式を含まないテンプレートリテラル", "`@ts-items/x`"],
  ["エスケープを含む文字列リテラル", String.raw`"\x40ts-items/x"`],
  ["括弧で包んだ文字列リテラル", '(("@ts-items/x"))'],
  ["as で包んだ文字列リテラル", '"@ts-items/x" as string'],
  ["satisfies で包んだ文字列リテラル", '"@ts-items/x" satisfies string'],
  ["! で包んだ文字列リテラル", '"@ts-items/x"!'],
  ["<T> で包んだ文字列リテラル", '<string>"@ts-items/x"'],
] as const

const DYNAMIC_CASES = [
  ["文字列の連結式", '"@ts-items/" + name'],
  ["括弧で包んだ文字列の連結式", '("@ts-items/" + name)'],
  ["変数", "name"],
  ["文字列以外のリテラル", "null"],
  ["式を含むテンプレートリテラル", `\`@ts-items/\${name}\``],
] as const

describe("toStaticSource", () => {
  it.each(STATIC_CASES)("%s は値を返す", (_title, expressionText) => {
    expect(toStaticSource(parseExpression(expressionText))?.value).toBe("@ts-items/x")
  })

  it.each(DYNAMIC_CASES)("%s は返さない", (_title, expressionText) => {
    expect(toStaticSource(parseExpression(expressionText))).toBeUndefined()
  })
})
