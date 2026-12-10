import { useTranslations } from "next-intl"
import { Fragment } from "react"

import { PACKAGE_MASTER } from "../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
import { PROJECT_NAME } from "../../../constants/PROJECT_NAME/PROJECT_NAME.ts"
import { renderLineBreak } from "../../../utilities/renderLineBreak/renderLineBreak.tsx"
import { Heading1WrapperWithIcon, Section } from "../../ui/docsElements/docsElements.tsx"
import { Heading } from "../../ui/Heading/Heading.tsx"
import { LINT_ICON_ELEMENT } from "./constants/LINT_ICON_ELEMENT/LINT_ICON_ELEMENT.tsx"

import type { FC } from "react"

export const OxlintConfigHome: FC = () => {
  const pagesTranslate = useTranslations("pages")
  const { name: packageName } = PACKAGE_MASTER["oxlint-config"]

  return (
    <Fragment>
      <Heading1WrapperWithIcon iconNode={LINT_ICON_ELEMENT}>
        <Heading headingTag="h1" id={packageName}>
          {PROJECT_NAME}/{packageName}
        </Heading>
      </Heading1WrapperWithIcon>

      <Section>
        <Heading headingTag="h2" id="introduction">
          {pagesTranslate("oxlintConfigHome.pageTitle")}
        </Heading>

        <p>{pagesTranslate.rich("oxlintConfigHome.pageDescription", { br: renderLineBreak })}</p>
      </Section>

      <Section>
        <Heading headingTag="h2" id="overview">
          {pagesTranslate("oxlintConfigHome.backgroundTitle")}
        </Heading>

        <p>
          {pagesTranslate.rich("oxlintConfigHome.backgroundDescription", { br: renderLineBreak })}
        </p>
      </Section>
    </Fragment>
  )
}
