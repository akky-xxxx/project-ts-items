import type { Dictionary } from "../../../../../../types/Dictionary/Dictionary.ts"

export const CHANGE_LOG = {
  logTypeSelector: {
    commits: {
      en: "Commits",
      ja: "コミット",
    },
    description: {
      en: "Please select log type that you want to view.",
      ja: "ログの種別を選択してください。",
    },
    releases: {
      en: "Releases",
      ja: "リリース",
    },
  },
  notFound: {
    en: "Not found results.<br></br>Please retry to change conditions.",
    ja: "結果が見つかりませんでした。<br></br>条件を変えて試してください。",
  },
  packageSelector: {
    description: {
      en: "Please select package that you want to view.",
      ja: "ログを見るパッケージを選択してください。",
    },
  },
  pageNumber: {
    en: "Page {page}",
    ja: "{page}ページ目",
  },
  pageTitle: {
    en: "change-log",
    ja: "変更履歴",
  },
} as const satisfies Dictionary
