import { CONFIG_NAMES } from "../../../../../../constants/CONFIG_NAMES/CONFIG_NAMES.ts"
import { PACKAGE_MASTER } from "../../../../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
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

  const items: Items = [
    {
      href: `/packages/${PACKAGE_MASTER["oxlint-config"].name}/`,
      text: pagesTranslate("oxlintConfigHome.pageTitle"),
    },
    {
      href: `/packages/${PACKAGE_MASTER["oxlint-config"].name}/quickstart/`,
      text: pagesTranslate("oxlintConfigQuickstart.pageTitle"),
    },
  ]

  if (await isFeatureEnabled("oxlintDetailPagesFeature")) {
    items.push({
      href: `/packages/${PACKAGE_MASTER["oxlint-config"].name}/configuration-list/`,
      items: [
        {
          href: `/packages/${PACKAGE_MASTER["oxlint-config"].name}/configuration-list/base-config-rules/`,
          text: CONFIG_NAMES.baseConfig,
        },
      ],
      text: pagesTranslate("oxlintConfigConfigurationList.pageTitle"),
    })
  }

  return items
}
