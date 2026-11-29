import { useTranslations } from "next-intl"
import { Fragment } from "react"

import { PACKAGE_MASTER } from "../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
import { PROJECT_NAME } from "../../../constants/PROJECT_NAME/PROJECT_NAME.ts"
import { Heading1WrapperWithIcon, Section } from "../../ui/docsElements/docsElements.tsx"
import { Heading } from "../../ui/Heading/Heading.tsx"
import { FORMAT_ICON_ELEMENT } from "./constants/FORMAT_ICON_ELEMENT/FORMAT_ICON_ELEMENT.tsx"

import type { FC } from "react"

export const OxfmtConfigHome: FC = () => {
  const pagesTranslate = useTranslations("pages")

  return (
    <Fragment>
      <Heading1WrapperWithIcon iconNode={FORMAT_ICON_ELEMENT}>
        <Heading headingTag="h1" id={PACKAGE_MASTER["oxfmt-config"].name}>
          {PROJECT_NAME}/{PACKAGE_MASTER["oxfmt-config"].name}
        </Heading>
      </Heading1WrapperWithIcon>

      <Section>
        <Heading headingTag="h2" id="introduction">
          {pagesTranslate("oxfmtConfigHome.pageTitle")}
        </Heading>

        <p>{pagesTranslate("oxfmtConfigHome.pageDescription")}</p>
      </Section>

      <Section>
        <Heading headingTag="h2" id="overview">
          {pagesTranslate("oxfmtConfigHome.backgroundTitle")}
        </Heading>

        <p>{pagesTranslate("oxfmtConfigHome.backgroundDescription")}</p>
      </Section>
    </Fragment>
  )
}
