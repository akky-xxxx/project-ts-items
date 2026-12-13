import { describe, expect, it } from "bun:test"
import { parseSync } from "oxc-parser"

import { extractReferenceTypes } from "./extractReferenceTypes.mts"

const extract = (sourceLines: string[]) => {
  const { comments, program } = parseSync("index.ts", sourceLines.join("\n"))
  return extractReferenceTypes(comments, program).map((source) => source.value)
}

const EXTRACTED_CASES = [
  ["文が無いファイル", ['/// <reference types="@ts-items/x" />']],
  ["文より前", ['/// <reference types="@ts-items/x" />', "export {}"]],
  ["ブロックコメントの後", ["/* comment */", '/// <reference types="@ts-items/x" />', "export {}"]],
  ["hashbang の後", ["#!/usr/bin/env bun", '/// <reference types="@ts-items/x" />', "export {}"]],
  [
    "resolution-mode が先にある",
    ['/// <reference resolution-mode="import" types="@ts-items/x" />'],
  ],
  ["単一引用符で、空白が多い", ["///   <reference  types = '@ts-items/x'  />"]],
  ["名前と属性名がすべて大文字", ['/// <REFERENCE TYPES="@ts-items/x" />']],
] as const

const IGNORED_CASES = [
  ["import の後", ['import "./a"', '/// <reference types="@ts-items/x" />']],
  ['"use strict" の後', ['"use strict"', '/// <reference types="@ts-items/x" />']],
  ["スラッシュ2つのコメント", ['// <reference types="@ts-items/x" />']],
  ["ブロックコメント", ['/*/ <reference types="@ts-items/x" /> */']],
  ["types 以外の属性", ['/// <reference path="./x.d.ts" />']],
  ["types で終わる別の名前の属性", ['/// <reference data-types="@ts-items/x" />']],
] as const

describe("extractReferenceTypes", () => {
  it.each(EXTRACTED_CASES)("%s の reference types は types の値を返す", (_title, sourceLines) => {
    expect(extract([...sourceLines])).toEqual(["@ts-items/x"])
  })

  it("名前と属性名の大文字・小文字が混ざっていても、値は原文どおりに返す", () => {
    const sourceLine = '/// <Reference Types="@ts-items/Mixed" Resolution-Mode="import" />'

    expect(extract([sourceLine])).toEqual(["@ts-items/Mixed"])
  })

  it.each(IGNORED_CASES)("%s は返さない", (_title, sourceLines) => {
    expect(extract([...sourceLines])).toEqual([])
  })
})
