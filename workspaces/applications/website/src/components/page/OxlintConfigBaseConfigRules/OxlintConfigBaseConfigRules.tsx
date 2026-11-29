import { baseConfig } from "@ts-items/oxlint-config"
import { useTranslations } from "next-intl"
import { Fragment } from "react"

import { CodeArea } from "../../../clientComponents/feature/CodeArea/CodeArea.tsx"
import { ExpandableContents } from "../../../clientComponents/feature/ExpandableContents/ExpandableContents.tsx"
import { BASE_CONFIG_CATEGORIES } from "../../../constants/BASE_CONFIG_CATEGORIES/BASE_CONFIG_CATEGORIES.ts"
import { BASE_CONFIG_NAME } from "../../../constants/BASE_CONFIG_NAME/BASE_CONFIG_NAME.ts"
import { COPY_ICON_ELEMENT } from "../../../constants/COPY_ICON_ELEMENT/COPY_ICON_ELEMENT.tsx"
import { INDENT_SIZE } from "../../../constants/INDENT_SIZE/INDENT_SIZE.ts"
import { createBaseConfigRuleDetails } from "../../../utilities/createBaseConfigRuleDetails/createBaseConfigRuleDetails.ts"
import { Breadcrumb } from "../../ui/Breadcrumb/Breadcrumb.tsx"
import { CodeBlock } from "../../ui/CodeBlock/CodeBlock.tsx"
import { Heading1Wrapper, Section } from "../../ui/docsElements/docsElements.tsx"
import { Heading } from "../../ui/Heading/Heading.tsx"
import { RuleDetail } from "../../ui/RuleDetail/RuleDetail.tsx"

import type { ComponentProps, FC } from "react"

import styles from "./oxlintConfigBaseConfigRules.module.css"

const OVERALL = JSON.stringify(baseConfig, null, INDENT_SIZE)
const baseConfigRuleDetails = createBaseConfigRuleDetails()

type Props = {
  breadcrumbItems: NonNullable<ComponentProps<typeof Breadcrumb>["items"]>
}

export const OxlintConfigBaseConfigRules: FC<Props> = (props) => {
  const { breadcrumbItems } = props
  const pagesTranslate = useTranslations("pages")
  const pageTitleText = BASE_CONFIG_NAME

  return (
    <Fragment>
      <Breadcrumb currentPageText={pageTitleText} items={breadcrumbItems} />

      <Heading1Wrapper>
        <Heading headingTag="h1" id="base-config">
          {pageTitleText}
        </Heading>
      </Heading1Wrapper>

      <p>{pagesTranslate("oxlintConfigBaseConfigRules.pageDescription")}</p>

      <Section>
        <Heading headingTag="h2" id="overall">
          {pagesTranslate("oxlintConfigBaseConfigRules.overall")}
        </Heading>

        <div className={styles.expandableContentWrapper}>
          <ExpandableContents>
            <CodeArea copyTargetText={OVERALL} title="JSON" copyIconElement={COPY_ICON_ELEMENT}>
              <CodeBlock code={OVERALL} lang="typescript" />
            </CodeArea>
          </ExpandableContents>
        </div>

        <Section>
          <Heading headingTag="h2" id="rules">
            {pagesTranslate("oxlintConfigBaseConfigRules.rules")}
          </Heading>

          {BASE_CONFIG_CATEGORIES.map((category) => (
            <Section key={category}>
              <Heading headingTag="h3" id={category}>
                {pagesTranslate("oxlintConfigBaseConfigRules.categoryHeading", { category })}
              </Heading>

              <ul className={styles.ul}>
                {baseConfigRuleDetails[category].map((detail) => (
                  <li key={detail.ruleName}>
                    <RuleDetail {...detail} />
                  </li>
                ))}
              </ul>
            </Section>
          ))}
        </Section>
      </Section>
    </Fragment>
  )
}
