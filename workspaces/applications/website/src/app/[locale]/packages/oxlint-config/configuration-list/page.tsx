import { hasLocale } from "next-intl"
import { getTranslations } from "next-intl/server"
import { notFound } from "next/navigation"

import { DocsPageLayout } from "../../../../../components/layout/DocsPageLayout/DocsPageLayout.tsx"
import { OxfmtConfigConfigurationList } from "../../../../../components/page/OxfmtConfigConfigurationList/OxfmtConfigConfigurationList.tsx"
import { Toc } from "../../../../../components/ui/Toc/Toc.tsx"
import { PACKAGE_MASTER } from "../../../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
import { routing } from "../../../../../i18n/constants/routing/routing.ts"
import { getConfigPresets } from "../../../../../utilities/getConfigPresets/getConfigPresets.ts"

import type { TocProps } from "../../../../../components/ui/Toc/types.ts"
import type { Metadata } from "next"
import type { ReactNode } from "react"

type Props = PageProps<"/[locale]/packages/oxlint-config/configuration-list">

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const { locale } = await props.params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }
  const pagesTranslate = await getTranslations({ locale, namespace: "pages" })

  return {
    description: pagesTranslate.markup("oxlintConfigConfigurationList.pageDescription", {
      br: () => " ",
    }),
    title: `${pagesTranslate("oxlintConfigConfigurationList.pageTitle")} | ${PACKAGE_MASTER["oxlint-config"].name}`,
  }
}

const Page = async (): Promise<ReactNode> => {
  const pagesTranslate = await getTranslations("pages")
  const configPresets = await getConfigPresets()
  const items = [
    {
      anchor: "#configuration-list",
      text: pagesTranslate("oxlintConfigConfigurationList.pageTitle"),
    },
    ...configPresets.map(({ anchor, configName }) => ({ anchor, text: configName })),
  ] satisfies TocProps["items"]

  return (
    <DocsPageLayout tocElement={<Toc items={items} />}>
      <OxfmtConfigConfigurationList configPresets={configPresets} />
    </DocsPageLayout>
  )
}

export default Page
