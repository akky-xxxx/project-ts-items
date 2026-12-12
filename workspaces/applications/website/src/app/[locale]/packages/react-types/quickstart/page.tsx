import { hasLocale } from "next-intl"
import { getTranslations } from "next-intl/server"
import { notFound } from "next/navigation"

import { DocsPageLayout } from "../../../../../components/layout/DocsPageLayout/DocsPageLayout.tsx"
import { ReactTypesQuickstart } from "../../../../../components/page/ReactTypesQuickstart/ReactTypesQuickstart.tsx"
import { Toc } from "../../../../../components/ui/Toc/Toc.tsx"
import { PACKAGE_MASTER } from "../../../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
import { REACT_TYPES_MASTER } from "../../../../../constants/REACT_TYPES_MASTER/REACT_TYPES_MASTER.ts"
import { routing } from "../../../../../i18n/constants/routing/routing.ts"

import type { TocProps } from "../../../../../components/ui/Toc/types.ts"
import type { Metadata } from "next"
import type { ReactNode } from "react"

type Props = PageProps<"/[locale]/packages/react-types/quickstart">

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const { locale } = await props.params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }
  const pagesTranslate = await getTranslations({ locale, namespace: "pages" })

  return {
    description: pagesTranslate("reactTypesQuickstart.pageDescription"),
    title: `${pagesTranslate("reactTypesQuickstart.pageTitle")} | ${PACKAGE_MASTER["react-types"].name}`,
  }
}

const Page = async (): Promise<ReactNode> => {
  const pagesTranslate = await getTranslations("pages")
  const items = [
    {
      anchor: "#quickstart",
      text: pagesTranslate("reactTypesQuickstart.pageTitle"),
    },
    {
      anchor: "#installation",
      text: pagesTranslate("reactTypesQuickstart.installTitle"),
    },
    {
      anchor: "#usage",
      text: pagesTranslate("reactTypesQuickstart.usageTitle"),
    },
    ...REACT_TYPES_MASTER.map(({ typeName }) => ({
      anchor: `#${typeName}`,
      text: typeName,
    })),
  ] satisfies TocProps["items"]

  return (
    <DocsPageLayout tocElement={<Toc items={items} />}>
      <ReactTypesQuickstart />
    </DocsPageLayout>
  )
}

export default Page
