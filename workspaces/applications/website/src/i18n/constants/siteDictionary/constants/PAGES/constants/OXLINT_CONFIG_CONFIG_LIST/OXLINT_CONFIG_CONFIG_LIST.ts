import type { Dictionary } from "../../../../../../types/Dictionary/Dictionary.ts"

export const OXLINT_CONFIG_CONFIG_LIST = {
  baseConfigDescription: {
    en: "Configuration for TypeScript projects.",
    ja: "TypeScript プロジェクト向けの設定です。",
  },
  documentText: {
    en: "Links to {configName} rules",
    ja: "{configName} の詳細はこちら",
  },
  nextConfigDescription: {
    en: "Configuration for Next.js projects.",
    ja: "Next.js プロジェクト向けの設定です。",
  },
  pageDescription: {
    en: "List of published configurations.<br></br>Choose the one that fits your project.",
    ja: "公開してる設定の一覧です。<br></br>プロジェクトに合わせて選択してください",
  },
  pageTitle: {
    en: "Configuration list",
    ja: "設定一覧",
  },
  reactConfigDescription: {
    en: "Configuration for React projects.",
    ja: "React プロジェクト向けの設定です。",
  },
  storybookConfigDescription: {
    en: "Relaxes overly strict rules for Storybook.",
    ja: "Storybook 向けに過度なルールを緩和してます。",
  },
  vitestConfigDescription: {
    en: "Relaxes overly strict rules for Vitest.",
    ja: "Vitest 向けに過度なルールを緩和してます。",
  },
} as const satisfies Dictionary
