import { hasLocale } from "next-intl"
import { getTranslations } from "next-intl/server"
import { notFound } from "next/navigation"

import { PackageSwitcher } from "../../../../clientComponents/feature/PackageSwitcher/PackageSwitcher.tsx"
import { DocsLayout } from "../../../../components/layout/DocsLayout/DocsLayout.tsx"
import { DocsSidebar } from "../../../../components/layout/DocsSidebar/DocsSidebar.tsx"
import { DocsNavigationUl } from "../../../../components/ui/DocsNavigationUl/DocsNavigationUl.tsx"
import { routing } from "../../../../i18n/constants/routing/routing.ts"
import { getPackageVersion } from "../../../../utilities/getPackageVersion/getPackageVersion.ts"
import { getItems } from "./modules/getItems/getItems.ts"

import type { ReactNode } from "react"

type Props = LayoutProps<"/[locale]">

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }))

const Layout = async (props: Props): Promise<ReactNode> => {
  const { children, params } = props
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }
  const [pagesTranslate, versionText] = await Promise.all([
    getTranslations({ locale, namespace: "pages" }),
    getPackageVersion("oxlint-config"),
  ])

  const items = await getItems({ pagesTranslate })

  return (
    <DocsLayout
      docsSidebarElement={
        <DocsSidebar
          npmHref="https://www.npmjs.com/package/@ts-items/oxlint-config"
          packagesSelectorElement={<PackageSwitcher />}
          docsNavigationUlElement={<DocsNavigationUl items={items} />}
          versionText={versionText}
        />
      }
    >
      {children}
    </DocsLayout>
  )
}

export default Layout
