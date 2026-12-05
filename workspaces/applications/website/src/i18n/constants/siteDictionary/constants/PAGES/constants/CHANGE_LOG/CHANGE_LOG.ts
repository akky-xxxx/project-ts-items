import type { Dictionary } from "../../../../../../types/Dictionary/Dictionary.ts"

export const CHANGE_LOG = {
  logTypeSelector: {
    commits: {
      en: "Commits",
      ja: "コミット",
    },
    description: {
      en: "Please select the type of log you want to view.",
      ja: "ログの種別を選択してください。",
    },
    releases: {
      en: "Releases",
      ja: "リリース",
    },
  },
  notFound: {
    en: "No results found.<br></br>Please try again with different conditions.",
    ja: "結果が見つかりませんでした。<br></br>条件を変えて再度お試しください。",
  },
  packageSelector: {
    description: {
      en: "Please select the package whose logs you want to view.",
      ja: "ログを見るパッケージを選択してください。",
    },
  },
  pageNumber: {
    en: "Page {page}",
    ja: "{page} ページ目",
  },
  pageTitle: {
    en: "Change log",
    ja: "変更履歴",
  },
} as const satisfies Dictionary
