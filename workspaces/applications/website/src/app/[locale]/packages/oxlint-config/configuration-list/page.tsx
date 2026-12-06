import { hasLocale } from "next-intl"
import { getTranslations } from "next-intl/server"
import { notFound } from "next/navigation"

import { DocsPageLayout } from "../../../../../components/layout/DocsPageLayout/DocsPageLayout.tsx"
import { OxfmtConfigConfigurationList } from "../../../../../components/page/OxfmtConfigConfigurationList/OxfmtConfigConfigurationList.tsx"
import { Toc } from "../../../../../components/ui/Toc/Toc.tsx"
import { CONFIG_NAMES } from "../../../../../constants/CONFIG_NAMES/CONFIG_NAMES.ts"
import { PACKAGE_MASTER } from "../../../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
import { routing } from "../../../../../i18n/constants/routing/routing.ts"

import type { Metadata } from "next"
import type { ComponentProps, ReactNode } from "react"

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
  const items = [
    {
      anchor: "#configuration-list",
      text: pagesTranslate("oxlintConfigConfigurationList.pageTitle"),
    },
    {
      anchor: "#base-config",
      text: CONFIG_NAMES.baseConfig,
    },
    {
      anchor: "#react-config",
      text: CONFIG_NAMES.reactConfig,
    },
    {
      anchor: "#next-config",
      text: CONFIG_NAMES.nextConfig,
    },
    {
      anchor: "#vitest-config",
      text: CONFIG_NAMES.vitestConfig,
    },
    {
      anchor: "#storybook-config",
      text: CONFIG_NAMES.storybookConfig,
    },
  ] satisfies ComponentProps<typeof Toc>["items"]

  return (
    <DocsPageLayout tocElement={<Toc items={items} />}>
      <OxfmtConfigConfigurationList />
    </DocsPageLayout>
  )
}

export default Page
