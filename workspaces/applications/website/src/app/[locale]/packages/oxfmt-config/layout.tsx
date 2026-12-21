import { hasLocale } from "next-intl"
import { getTranslations } from "next-intl/server"
import { notFound } from "next/navigation"

import { PackageSwitcher } from "../../../../clientComponents/feature/PackageSwitcher/PackageSwitcher.tsx"
import { DocsLayout } from "../../../../components/layout/DocsLayout/DocsLayout.tsx"
import { DocsSidebar } from "../../../../components/layout/DocsSidebar/DocsSidebar.tsx"
import { DocsNavigationUl } from "../../../../components/ui/DocsNavigationUl/DocsNavigationUl.tsx"
import { PACKAGE_MASTER } from "../../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
import { routing } from "../../../../i18n/constants/routing/routing.ts"

import type { ReactNode } from "react"

type Props = LayoutProps<"/[locale]">

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }))

const Layout = async (props: Props): Promise<ReactNode> => {
  const { children, params } = props
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }
  const pagesTranslate = await getTranslations({ locale, namespace: "pages" })
  const packageRootHref = `/packages/${PACKAGE_MASTER["oxfmt-config"].name}/`

  return (
    <DocsLayout
      docsSidebarElement={
        <DocsSidebar
          npmHref="https://www.npmjs.com/package/@ts-items/oxfmt-config"
          packageName="oxfmt-config"
          packagesSelectorElement={<PackageSwitcher />}
          docsNavigationUlElement={
            <DocsNavigationUl
              items={[
                {
                  href: packageRootHref,
                  text: pagesTranslate("oxfmtConfigHome.pageTitle"),
                },
                {
                  href: `${packageRootHref}quickstart/`,
                  text: pagesTranslate("oxfmtConfigQuickstart.pageTitle"),
                },
              ]}
            />
          }
        />
      }
    >
      {children}
    </DocsLayout>
  )
}

export default Layout
