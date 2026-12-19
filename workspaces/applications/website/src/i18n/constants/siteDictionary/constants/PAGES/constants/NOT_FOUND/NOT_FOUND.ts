import type { Dictionary } from "../../../../../../types/Dictionary/Dictionary.ts"

export const NOT_FOUND = {
  packageTitleText: {
    en: "Packages",
    ja: "パッケージ",
  },
  pageDescription: {
    en: "Sorry, the page you are looking for doesn't exist or has been moved.<br></br>The page you requested doesn't exist, but you could try to search contents from below.",
    ja: "申し訳ございませんが、お探しのページは移動または削除された可能性があります。<br></br>リクエストされたページは存在しませんが、下記から見たいコンテンツをお探しください。",
  },
  pageSubTitle: {
    en: "Page not found",
    ja: "ページが見つかりません",
  },
} as const satisfies Dictionary
