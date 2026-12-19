import { useTranslations } from "next-intl"
import { Fragment } from "react"

import { PACKAGE_MASTER } from "../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
import { PROJECT_NAME } from "../../../constants/PROJECT_NAME/PROJECT_NAME.ts"
import { renderLineBreak } from "../../../utilities/renderLineBreak/renderLineBreak.tsx"
import { Heading1WrapperWithIcon, Section } from "../../ui/docsElements/docsElements.tsx"
import { Heading } from "../../ui/Heading/Heading.tsx"
import { TYPES_ICON_ELEMENT } from "./constants/TYPES_ICON_ELEMENT/TYPES_ICON_ELEMENT.tsx"

import type { FC } from "react"

export const ReactTypesHome: FC = () => {
  const pagesTranslate = useTranslations("pages")
  const { name: packageName } = PACKAGE_MASTER["react-types"]

  return (
    <Fragment>
      <Heading1WrapperWithIcon iconNode={TYPES_ICON_ELEMENT}>
        <Heading headingTag="h1" id={packageName}>
          {PROJECT_NAME}/{packageName}
        </Heading>
      </Heading1WrapperWithIcon>

      <Section>
        <Heading headingTag="h2" id="introduction">
          {pagesTranslate("reactTypesHome.pageTitle")}
        </Heading>

        <p>{pagesTranslate.rich("reactTypesHome.pageDescription", { br: renderLineBreak })}</p>
      </Section>

      <Section>
        <Heading headingTag="h2" id="overview">
          {pagesTranslate("reactTypesHome.backgroundTitle")}
        </Heading>

        <p>
          {pagesTranslate.rich("reactTypesHome.backgroundDescription", { br: renderLineBreak })}
        </p>
      </Section>
    </Fragment>
  )
}
