import type { ModuleSource } from "../ModuleSource/ModuleSource.mts"
import type { Comment, Program } from "oxc-parser"

const REFERENCE_TYPES_PATTERN =
  /^\/\s*<reference\s(?:[^>]*?\s)?types\s*=\s*(?<quote>["'])(?<value>.+?)\k<quote>/iu

const toReferenceTypesSource = (comment: Comment): ModuleSource[] => {
  const value = REFERENCE_TYPES_PATTERN.exec(comment.value)?.groups?.["value"]
  return comment.type === "Line" && value !== undefined ? [{ start: comment.start, value }] : []
}

/**
 * @description
 * `/// <reference types="..." />` の types 属性の値を返す。TypeScript がトリプルスラッシュ・ディレクティブとして
 * 扱う、最初の文より前の行コメントだけを対象にする(types より前に他の属性があってもよい)
 */
export const extractReferenceTypes = (comments: Comment[], program: Program): ModuleSource[] => {
  const [firstStatement] = program.body
  const end = firstStatement?.start ?? Number.POSITIVE_INFINITY
  return comments.filter((comment) => comment.start < end).flatMap(toReferenceTypesSource)
}
