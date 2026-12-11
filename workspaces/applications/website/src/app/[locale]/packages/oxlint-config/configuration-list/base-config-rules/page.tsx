import { hasLocale } from "next-intl"
import { getTranslations } from "next-intl/server"
import { notFound } from "next/navigation"

import { DocsPageLayout } from "../../../../../../components/layout/DocsPageLayout/DocsPageLayout.tsx"
import { OxlintConfigBaseConfigRules } from "../../../../../../components/page/OxlintConfigBaseConfigRules/OxlintConfigBaseConfigRules.tsx"
import { Toc } from "../../../../../../components/ui/Toc/Toc.tsx"
import { BASE_CONFIG_CATEGORIES } from "../../../../../../constants/BASE_CONFIG_CATEGORIES/BASE_CONFIG_CATEGORIES.ts"
import { CONFIG_NAMES } from "../../../../../../constants/CONFIG_NAMES/CONFIG_NAMES.ts"
import { PACKAGE_MASTER } from "../../../../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
import { routing } from "../../../../../../i18n/constants/routing/routing.ts"
import { createBaseConfigRuleDetails } from "../../../../../../utilities/createBaseConfigRuleDetails/createBaseConfigRuleDetails.ts"

import type { TocProps } from "../../../../../../components/ui/Toc/types.ts"
import type { Metadata } from "next"
import type { ReactNode } from "react"

type Props = PageProps<"/[locale]/packages/oxlint-config/configuration-list/base-config-rules">

const baseConfigRuleDetails = createBaseConfigRuleDetails()

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const { locale } = await props.params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }
  const pagesTranslate = await getTranslations({ locale, namespace: "pages" })

  return {
    description: pagesTranslate.markup("oxlintConfigBaseConfigRules.pageDescription", {
      br: () => " ",
    }),
    title: `${CONFIG_NAMES.baseConfig} | ${PACKAGE_MASTER["oxlint-config"].name}`,
  }
}

const Page = async (): Promise<ReactNode> => {
  const pagesTranslate = await getTranslations("pages")
  const items = [
    {
      anchor: "#base-config",
      text: CONFIG_NAMES.baseConfig,
    },
    {
      anchor: "#overall",
      text: pagesTranslate("oxlintConfigBaseConfigRules.overall"),
    },
    {
      anchor: "#rules",
      text: pagesTranslate("oxlintConfigBaseConfigRules.rules"),
    },
    ...BASE_CONFIG_CATEGORIES.flatMap((category) => {
      const rules = baseConfigRuleDetails[category].map((rule) => {
        const { ruleName } = rule

        return {
          anchor: `#${ruleName}`,
          text: ruleName.replace(`${category}/`, ""),
        }
      })
      rules.unshift({
        anchor: `#${category}`,
        text: pagesTranslate("oxlintConfigBaseConfigRules.categoryHeading", { category }),
      })
      return rules
    }),
  ] satisfies TocProps["items"]

  return (
    <DocsPageLayout tocElement={<Toc items={items} />}>
      <OxlintConfigBaseConfigRules />
    </DocsPageLayout>
  )
}

export default Page
