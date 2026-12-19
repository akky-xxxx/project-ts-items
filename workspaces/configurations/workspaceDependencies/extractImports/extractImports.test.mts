import { describe, expect, it } from "bun:test"

import { extractImports } from "./extractImports.mts"

const EXTRACTED_CASES = [
  ["静的 import", 'import { value } from "@ts-items/x"'],
  ["型だけの import", 'import type { Type } from "@ts-items/x"'],
  ["型だけの名前付き import", 'import { type Type } from "@ts-items/x"'],
  ["副作用のみの import", 'import "@ts-items/x"'],
  ["re-export", 'export { value } from "@ts-items/x"'],
  ["型だけの re-export", 'export type { Type } from "@ts-items/x"'],
  ["空の re-export", 'export {} from "@ts-items/x"'],
  ["export * from", 'export * from "@ts-items/x"'],
  ["文字列リテラルの動的 import", 'await import("@ts-items/x")'],
  ["括弧付きの動的 import", 'await import(("@ts-items/x"))'],
  ["TypeScript の import 型", 'type Type = import("@ts-items/x").Type'],
  ["import = require", 'import value = require("@ts-items/x")'],
  ["ファイル先頭の reference types", '/// <reference types="@ts-items/x" />'],
] as const

const IGNORED_CASES = [
  ["文字列の連結式の動的 import", 'await import("@ts-items/" + name + "/suffix")'],
  ["require", 'const value = require("@ts-items/x")'],
  ["引数で受け取った require", 'const load = (require: Load) => require("@ts-items/x")'],
  ["import 以外の文字列", 'const command = "bun add -D @ts-items/x"'],
  [
    "文の後の reference types",
    `export {}
/// <reference types="@ts-items/x" />`,
  ],
] as const

const LINE_TERMINATOR_CASES = [
  ["LF", "\n"],
  ["CRLF", "\r\n"],
  ["CR", "\r"],
  ["LINE SEPARATOR", "\u2028"],
] as const

describe("extractImports", () => {
  it.each(EXTRACTED_CASES)("%s の module 名を返す", (_title, sourceText) => {
    expect(extractImports("index.ts", sourceText)).toEqual([{ line: 1, specifier: "@ts-items/x" }])
  })

  it.each(IGNORED_CASES)("%s は返さない", (_title, sourceText) => {
    expect(extractImports("index.ts", sourceText)).toEqual([])
  })

  it.each(LINE_TERMINATOR_CASES)(
    "行終端が %s の場合も、出現順に正しい行番号を返す",
    (_title, lineTerminator) => {
      const sourceText = ["// 日本語", 'import "@ts-items/a"', "", 'import "@ts-items/b"']

      expect(extractImports("index.ts", sourceText.join(lineTerminator))).toEqual([
        { line: 2, specifier: "@ts-items/a" },
        { line: 4, specifier: "@ts-items/b" },
      ])
    },
  )

  it("ファイル先頭の reference types と、その後の import を出現順に返す", () => {
    const sourceText = ['/// <reference types="@ts-items/a" />', 'import "@ts-items/b"']

    expect(extractImports("index.ts", sourceText.join("\n"))).toEqual([
      { line: 1, specifier: "@ts-items/a" },
      { line: 2, specifier: "@ts-items/b" },
    ])
  })

  it("型アサーションの中に import 型がある動的 import も、出現順に返す", () => {
    const sourceText = ['await import(<import("@ts-items/a").Name>', '"@ts-items/b")']

    expect(extractImports("index.ts", sourceText.join("\n"))).toEqual([
      { line: 1, specifier: "@ts-items/a" },
      { line: 2, specifier: "@ts-items/b" },
    ])
  })

  it("拡張子に応じて JSX を解釈する", () => {
    const sourceText = ['import { Item } from "@ts-items/x"', "export const node = <Item />"]

    expect(extractImports("index.tsx", sourceText.join("\n"))).toEqual([
      { line: 1, specifier: "@ts-items/x" },
    ])
  })

  it("構文エラーがある場合は、ファイルのパスを含めて例外を投げる", () => {
    expect(() => extractImports("broken.ts", "import {")).toThrow("failed to parse broken.ts")
  })
})
