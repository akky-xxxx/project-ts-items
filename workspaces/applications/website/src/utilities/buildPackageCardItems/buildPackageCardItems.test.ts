import { createTranslator } from "next-intl"
import { describe, expect, it } from "vitest"

import { siteDictionary } from "../../i18n/constants/siteDictionary/siteDictionary.ts"
import { toLocaleMessages } from "../../i18n/utilities/toLocaleMessages/toLocaleMessages.ts"
import { buildPackageCardItems } from "./buildPackageCardItems.tsx"

const messages = toLocaleMessages(siteDictionary, "en")

const buildItems = (
  headingTag: Parameters<typeof buildPackageCardItems>[number]["headingTag"] = "h2",
) =>
  buildPackageCardItems({
    headingTag,
    packageTranslate: createTranslator({ locale: "en", messages, namespace: "packages" }),
  })

describe(buildPackageCardItems, () => {
  it("oxlint-config、oxfmt-config、react-types の順に3件を返す", () => {
    expect(buildItems().map((item) => item.packageNameText)).toStrictEqual([
      "@ts-items/oxlint-config",
      "@ts-items/oxfmt-config",
      "@ts-items/react-types",
    ])
  })

  it("各パッケージのバージョンの取得に使うパッケージ名を返す", () => {
    expect(buildItems().map((item) => item.packageName)).toStrictEqual([
      "oxlint-config",
      "oxfmt-config",
      "react-types",
    ])
  })

  it("各パッケージの詳細ページへのリンク先を返す", () => {
    expect(buildItems().map((item) => item.innerLinkHref)).toStrictEqual([
      "/packages/oxlint-config/",
      "/packages/oxfmt-config/",
      "/packages/react-types/",
    ])
  })

  it("h2 を指定すると各カードの見出しを h2 にする", () => {
    expect(buildItems("h2").map((item) => item.headingTag)).toStrictEqual(["h2", "h2", "h2"])
  })

  it("h3 を指定すると各カードの見出しを h3 にする", () => {
    expect(buildItems("h3").map((item) => item.headingTag)).toStrictEqual(["h3", "h3", "h3"])
  })
})
