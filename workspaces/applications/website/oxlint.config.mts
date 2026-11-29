import { forConfigurationFiles, forZod } from "@ts-items/configurations/oxlint"
import { nextConfig, storybookConfig, vitestConfig } from "@ts-items/oxlint-config"
import { defineConfig } from "oxlint"

// Routing は next-intl に寄せる
const restrictedPaths = [
  { message: "next-intl の Link を使う", name: "next/link" },
  {
    importNames: ["permanentRedirect", "redirect", "usePathname", "useRouter"],
    message: "next-intl の createNavigation のものを使う",
    name: "next/navigation",
  },
]

const config = defineConfig({
  extends: [nextConfig, forConfigurationFiles, forZod, storybookConfig, vitestConfig],
  options: {
    typeAware: true,
  },
  overrides: [
    {
      // Font loader (next/font) の関数は大文字始まりだが constructor ではない
      files: ["src/constants/FONT_VARIABLES/FONT_VARIABLES.ts"],
      rules: {
        "eslint/new-cap": "off",
      },
    },
    {
      // Request config は next-intl の規約で default export する
      files: ["src/i18n/request.ts"],
      rules: {
        "import/no-default-export": "off",
      },
    },
    {
      // [locale] 配下の layout / page は Server Component で再レンダリング・memo 比較が起きないため、
      // JSX・配列リテラルを props で渡すことを許可する
      // Glob では [ と ] が文字クラスになるため、[[] と []] で表す
      files: ["src/app/[[]locale[]]/**/{layout,page}.tsx"],
      rules: {
        "react-perf/jsx-no-jsx-as-prop": "off",
        "react-perf/jsx-no-new-array-as-prop": "off",
      },
    },
    {
      // Src/tests/** は stories からのみ import を許可する
      // Play 関数はアサーションが並ぶため statement 数を緩和する
      files: ["**/*.stories.tsx"],
      rules: {
        // oxlint-disable-next-line no-magic-numbers
        "eslint/max-statements": ["error", 20],
        "eslint/no-restricted-imports": ["error", { paths: restrictedPaths }],
      },
    },
    {
      // Storybook の設定(preview 等)も非プロダクトコードのため、src/tests/** の import を許可する
      files: [".storybook/**"],
      rules: {
        "eslint/no-restricted-imports": ["error", { paths: restrictedPaths }],
      },
    },
    {
      // src/components/page は routing 対象となり、画面構成全体を司るためネストの階層を制御すべきでない
      files: ["src/components/page/**"],
      rules: {
        "eslint/max-lines": "off",
        "react/jsx-max-depth": "off",
      },
    },
  ],
  rules: {
    // Src/tests/** は非プロダクトコード向け
    "eslint/no-restricted-imports": [
      "error",
      {
        paths: restrictedPaths,
        patterns: [{ group: ["**/tests/**"], message: "stories からのみ import する" }],
      },
    ],
  },
})

export default config
