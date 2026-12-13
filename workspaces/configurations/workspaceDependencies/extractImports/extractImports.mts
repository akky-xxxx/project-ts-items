import { parseSync, Visitor } from "oxc-parser"

import { extractReferenceTypes } from "../extractReferenceTypes/extractReferenceTypes.mts"
import { toStaticSource } from "../toStaticSource/toStaticSource.mts"

import type { ImportedModule } from "../ImportedModule/ImportedModule.mts"
import type { ModuleSource } from "../ModuleSource/ModuleSource.mts"

const BEGINNING = 0
const LINE_TERMINATOR_PATTERN = /\r\n|[\n\r\u2028\u2029]/u

const toLine = (sourceText: string, offset: number): number =>
  sourceText.slice(BEGINNING, offset).split(LINE_TERMINATOR_PATTERN).length

/**
 * @description
 * ファイルが参照する module 名と行番号を、出現順に返す。対象は import / export ... from(空の `export {} from` を含む)/
 * export * from / 値が静的に決まる import() / TypeScript の import 型・`import x = require()` /
 * ファイル先頭の `/// <reference types>`。型だけの import も含める。`require()` は対象外
 */
export const extractImports = (filePath: string, sourceText: string): ImportedModule[] => {
  const { comments, errors, program } = parseSync(filePath, sourceText)
  const [firstError] = errors
  if (firstError !== undefined) {
    throw new Error(`failed to parse ${filePath}: ${firstError.message}`)
  }

  const sources: (ModuleSource | null | undefined)[] = extractReferenceTypes(comments, program)
  new Visitor({
    ExportAllDeclaration: (node) => {
      sources.push(node.source)
    },
    ExportNamedDeclaration: (node) => {
      sources.push(node.source)
    },
    ImportDeclaration: (node) => {
      sources.push(node.source)
    },
    ImportExpression: (node) => {
      sources.push(toStaticSource(node.source))
    },
    TSExternalModuleReference: (node) => {
      sources.push(node.expression)
    },
    TSImportType: (node) => {
      sources.push(node.source)
    },
  }).visit(program)

  return sources
    .flatMap((source) => (source ? [source] : []))
    .toSorted((left, right) => left.start - right.start)
    .map((source) => ({ line: toLine(sourceText, source.start), specifier: source.value }))
}
