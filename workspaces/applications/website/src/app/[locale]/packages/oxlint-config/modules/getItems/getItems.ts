import { PACKAGE_MASTER } from "../../../../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
import { getConfigPresets } from "../../../../../../utilities/getConfigPresets/getConfigPresets.ts"
import { isFeatureEnabled } from "../../../../../../utilities/isFeatureEnabled/isFeatureEnabled.ts"

import type { DocsNavigationUl } from "../../../../../../components/ui/DocsNavigationUl/DocsNavigationUl.tsx"
import type { createTranslator, Messages } from "next-intl"
import type { ComponentProps } from "react"

type Items = ComponentProps<typeof DocsNavigationUl>["items"]

type Input = {
  pagesTranslate: ReturnType<typeof createTranslator<Messages, "pages">>
}
type Output = Promise<Items>
type GetItems = (input: Input) => Output

export const getItems: GetItems = async (input) => {
  const { pagesTranslate } = input
  const { name: packageName } = PACKAGE_MASTER["oxlint-config"]
  const packageRootHref = `/packages/${packageName}/`

  const items: Items = [
    {
      href: packageRootHref,
      text: pagesTranslate("oxlintConfigHome.pageTitle"),
    },
    {
      href: `${packageRootHref}quickstart/`,
      text: pagesTranslate("oxlintConfigQuickstart.pageTitle"),
    },
  ]

  if (await isFeatureEnabled("oxlintDetailPagesFeature")) {
    const configPresets = await getConfigPresets()
    const detailSubItems = configPresets.map((datum) => {
      const { configName, link } = datum

      return {
        href: `/packages/${packageName}/configuration-list/${link}-rules/`,
        text: configName,
      }
    })
    items.push({
      href: `/packages/${packageName}/configuration-list/`,
      items: detailSubItems,
      text: pagesTranslate("oxlintConfigConfigurationList.pageTitle"),
    } satisfies NonNullable<Items>[number])
  }

  return items
}
