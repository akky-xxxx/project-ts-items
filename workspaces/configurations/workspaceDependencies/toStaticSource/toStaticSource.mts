import type { ModuleSource } from "../ModuleSource/ModuleSource.mts"
import type {
  Expression,
  ParenthesizedExpression,
  TemplateLiteral,
  TSAsExpression,
  TSNonNullExpression,
  TSSatisfiesExpression,
  TSTypeAssertion,
} from "oxc-parser"

type WrapperExpression =
  | ParenthesizedExpression
  | TSAsExpression
  | TSNonNullExpression
  | TSSatisfiesExpression
  | TSTypeAssertion

const WRAPPER_TYPES: ReadonlySet<Expression["type"]> = new Set([
  "ParenthesizedExpression",
  "TSAsExpression",
  "TSNonNullExpression",
  "TSSatisfiesExpression",
  "TSTypeAssertion",
])

const isWrapper = (node: Expression): node is WrapperExpression => WRAPPER_TYPES.has(node.type)

/** 括弧と、実行時の値を変えない TypeScript の型の注釈(`as`・`satisfies`・`!`・`<T>x`)を外す */
const unwrap = (node: Expression): Expression => (isWrapper(node) ? unwrap(node.expression) : node)

const toTemplateSource = (node: TemplateLiteral): ModuleSource | undefined => {
  const [firstExpression] = node.expressions
  const [quasi] = node.quasis
  if (firstExpression !== undefined || quasi === undefined) {
    return undefined
  }
  return typeof quasi.value.cooked === "string"
    ? { start: node.start, value: quasi.value.cooked }
    : undefined
}

/**
 * @description
 * 値が式によらず決まる文字列(文字列リテラルと、式を含まないテンプレートリテラル)だけを返す。
 * 括弧と TypeScript の型の注釈で包まれていれば、外してから判定する
 */
export const toStaticSource = (node: Expression): ModuleSource | undefined => {
  const expression = unwrap(node)
  if (expression.type === "TemplateLiteral") {
    return toTemplateSource(expression)
  }
  return expression.type === "Literal" && typeof expression.value === "string"
    ? { start: expression.start, value: expression.value }
    : undefined
}
