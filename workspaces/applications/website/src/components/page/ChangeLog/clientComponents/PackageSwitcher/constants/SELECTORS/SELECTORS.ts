import type { Selector } from "../../types.ts"

export const SELECTORS = [
  "oxlint-config",
  "oxfmt-config",
  "react-types",
] as const satisfies Selector[]
