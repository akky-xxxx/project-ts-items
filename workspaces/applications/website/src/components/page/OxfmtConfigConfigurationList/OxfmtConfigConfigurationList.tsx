import { useTranslations } from "next-intl"
import { Fragment } from "react"

import { Link } from "../../../utilities/navigation/navigation.ts"
import { renderLineBreak } from "../../../utilities/renderLineBreak/renderLineBreak.tsx"
import { Section } from "../../ui/docsElements/docsElements.tsx"
import { Heading } from "../../ui/Heading/Heading.tsx"

import type { getConfigPresets } from "../../../utilities/getConfigPresets/getConfigPresets.ts"
import type { FC } from "react"

type Props = {
  configPresets: Awaited<ReturnType<typeof getConfigPresets>>
}

const HREF_BASE = "/packages/oxlint-config/configuration-list"

export const OxfmtConfigConfigurationList: FC<Props> = (props) => {
  const { configPresets } = props
  const pagesTranslate = useTranslations("pages")

  return (
    <Fragment>
      <Heading headingTag="h1" id="configuration-list">
        {pagesTranslate("oxlintConfigConfigurationList.pageTitle")}
      </Heading>

      <p>
        {pagesTranslate.rich("oxlintConfigConfigurationList.pageDescription", {
          br: renderLineBreak,
        })}
      </p>

      {configPresets.map((configPreset) => {
        const { configName, descriptionKey, link } = configPreset
        const href = `${HREF_BASE}/${link}-rules/`

        return (
          <Section key={configName}>
            <Heading headingTag="h2" id={link}>
              {configName}
            </Heading>

            <p>{pagesTranslate(descriptionKey)}</p>

            <Link href={href}>
              {pagesTranslate("oxlintConfigConfigurationList.documentText", { configName })}
            </Link>
          </Section>
        )
      })}
    </Fragment>
  )
}
