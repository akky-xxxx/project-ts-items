import { getTranslations } from "next-intl/server"

import { NotFound } from "../../components/page/NotFound/NotFound.tsx"
import { buildPackageCardItems } from "../../utilities/buildPackageCardItems/buildPackageCardItems.tsx"
import { getPackageVersion } from "../../utilities/getPackageVersion/getPackageVersion.ts"

import type { Metadata } from "next"
import type { ReactNode } from "react"

// not-found は props を受け取らないため、locale は i18n/request.ts が root params から解決する
export const generateMetadata = async (): Promise<Metadata> => {
  const pagesTranslate = await getTranslations("pages")

  return {
    // 説明文の meta タグは改行できないため、<br> を半角スペースに置き換える
    description: pagesTranslate.markup("notFound.pageDescription", { br: () => " " }),
    title: pagesTranslate("notFound.pageSubTitle"),
  }
}

const Page = async (): Promise<ReactNode> => {
  const [packageTranslate, oxfmtConfigVersion, oxlintConfigVersion, reactTypesVersion] =
    await Promise.all([
      getTranslations("packages"),
      getPackageVersion("oxfmt-config"),
      getPackageVersion("oxlint-config"),
      getPackageVersion("react-types"),
    ])

  return (
    <NotFound
      packages={buildPackageCardItems({
        headingTag: "h3",
        packageTranslate,
        versionTexts: {
          "oxfmt-config": oxfmtConfigVersion,
          "oxlint-config": oxlintConfigVersion,
          "react-types": reactTypesVersion,
        },
      })}
    />
  )
}

export default Page
