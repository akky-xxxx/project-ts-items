import { useTranslations } from "next-intl"
import { Fragment } from "react"

import { Tab } from "../../../clientComponents/feature/Tab/Tab.tsx"
import { COPY_ICON_ELEMENT } from "../../../constants/COPY_ICON_ELEMENT/COPY_ICON_ELEMENT.tsx"
import { renderLineBreak } from "../../../utilities/renderLineBreak/renderLineBreak.tsx"
import { Heading1Wrapper, Section } from "../../ui/docsElements/docsElements.tsx"
import { Heading } from "../../ui/Heading/Heading.tsx"
import { getCodeBlockMap } from "./clientComponents/feature/OxlintConfigSetup/modules/getCodeBlockMap/getCodeBlockMap.tsx"
import { OxlintConfigSetup } from "./clientComponents/feature/OxlintConfigSetup/OxlintConfigSetup.tsx"
import { INSTALL_TAB_ITEMS } from "./constants/INSTALL_TAB_ITEMS/INSTALL_TAB_ITEMS.tsx"

import type { FC } from "react"

import styles from "./oxlintConfigQuickstart.module.css"

const CODE_BLOCK_MAP = getCodeBlockMap()

export const OxlintConfigQuickstart: FC = () => {
  const pagesTranslate = useTranslations("pages")
  const pageTitleText = pagesTranslate("oxlintConfigQuickstart.pageTitle")

  return (
    <Fragment>
      <Heading1Wrapper>
        <Heading headingTag="h1" id="quickstart">
          {pageTitleText}
        </Heading>
      </Heading1Wrapper>

      <p>
        {pagesTranslate.rich("oxlintConfigQuickstart.pageDescription", { br: renderLineBreak })}
      </p>

      <Section>
        <Heading headingTag="h2" id="installation">
          {pagesTranslate("oxlintConfigQuickstart.installTitle")}
        </Heading>

        <div className={styles.tabWrapper}>
          <Tab copyIconElement={COPY_ICON_ELEMENT} items={INSTALL_TAB_ITEMS} title="Terminal" />
        </div>
      </Section>

      <Section>
        <Heading headingTag="h2" id="setup">
          {pagesTranslate("oxlintConfigQuickstart.setupTitle")}
        </Heading>

        <div className={styles.oxlintConfigSetupWrapper}>
          <OxlintConfigSetup codeBlockMap={CODE_BLOCK_MAP} />
        </div>
      </Section>
    </Fragment>
  )
}
