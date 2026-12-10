import { withRulePrefix } from "../../../../utilities/withRulePrefix/withRulePrefix.ts"

import type { DummyRuleMap } from "oxlint"

/* oxlint-disable no-magic-numbers */
export const eslintRules = withRulePrefix("eslint", {
  "arrow-body-style": ["warn", "as-needed"],
  "capitalized-comments": "off",
  "complexity": [
    "error",
    {
      max: 10,
      variant: "modified",
    },
  ],
  "curly": ["error", "all"],
  "id-length": [
    "warn",
    {
      exceptions: ["_"],
      min: 2,
    },
  ],
  "max-depth": ["warn", 3],
  "max-lines": ["warn", { max: 100 }],
  "max-lines-per-function": [
    "warn",
    {
      IIFEs: true,
      max: 50,
      skipBlankLines: true,
      skipComments: true,
    },
  ],
  "max-nested-callbacks": ["warn", 3],
  "max-params": ["warn", 3],
  "max-statements": ["warn", 10],
  "no-duplicate-imports": ["warn", { allowSeparateTypeImports: true }],
  "no-implicit-coercion": [
    "warn",
    {
      boolean: true,
      number: true,
      string: true,
    },
  ],
  "no-inline-comments": "off",
  "no-magic-numbers": [
    "warn",
    {
      ignoreNumericLiteralTypes: true,
      ignoreReadonlyClassProperties: true,
      ignoreTypeIndexes: true,
    },
  ],
  "no-nested-ternary": "error",
  "no-param-reassign": [
    "warn",
    {
      props: true,
    },
  ],
  "no-ternary": "off",
  "no-undefined": "off",
  "no-unneeded-ternary": "error",
  "no-use-before-define": "error",
  "no-warning-comments": "off",
  "one-var": "off",
  "prefer-named-capture-group": "warn",
  "require-await": "off",
  "sort-imports": "off",
  "sort-keys": ["warn", "asc", { allowLineSeparatedGroups: true }],
} as const satisfies DummyRuleMap)
