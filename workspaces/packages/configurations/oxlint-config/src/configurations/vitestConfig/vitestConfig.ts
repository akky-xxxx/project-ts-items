import { defineConfig } from "oxlint"

import { withRulePrefix } from "../../utilities/withRulePrefix/withRulePrefix.ts"

export const vitestConfig = defineConfig({
  overrides: [
    {
      files: ["**/*.{spec,test}.{cjs,cts,js,jsx,mjs,mts,ts,tsx}", "**/spec/**"],
      rules: {
        ...withRulePrefix("eslint", {
          // テストはケースごとに準備・実行・検証を並べ、padding-around-* 系のルールで空行も増えるため
          // oxlint-disable-next-line no-magic-numbers
          "max-lines": ["error", 200],
          // Describe・it・テスト対象のコールバックが重なり、ネストが深くなりやすいため
          // oxlint-disable-next-line no-magic-numbers
          "max-nested-callbacks": ["error", 5],
          // テストは期待値をハードコーディングするため
          "no-magic-numbers": "off",
        }),
        ...withRulePrefix("vitest", {
          // Storybook の play 関数などで storybook/test から import した expect を誤検知しないよう、vitest のテストファイルに限る
          "prefer-importing-vitest-globals": "error",
        }),
      },
    },
  ],
  plugins: ["vitest"],
  rules: withRulePrefix("vitest", {
    "no-hooks": "off",
    "no-importing-vitest-globals": "off",
    "prefer-expect-assertions": [
      "error",
      {
        onlyFunctionsWithAsyncKeyword: true,
        onlyFunctionsWithExpectInCallback: true,
        onlyFunctionsWithExpectInLoop: true,
      },
    ],
    "prefer-importing-vitest-globals": "off",
    // 真偽値は toBe(true) / toBe(false) で厳密に比較する。prefer-strict-boolean-matchers と矛盾するため
    "prefer-to-be-falsy": "off",
    "prefer-to-be-truthy": "off",
    "require-test-timeout": "off",
    "valid-title": ["error", { allowArguments: true }],
  }),
})
