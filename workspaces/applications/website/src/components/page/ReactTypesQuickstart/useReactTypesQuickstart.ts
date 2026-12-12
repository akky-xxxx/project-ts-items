import { useTranslations } from "next-intl"

import { REACT_TYPES_MASTER } from "../../../constants/REACT_TYPES_MASTER/REACT_TYPES_MASTER.ts"
import { renderCodeElement } from "../../../utilities/renderCodeElement/renderCodeElement.tsx"

import type { TypeRecord } from "./components/TypeRecord/TypeRecord.tsx"
import type { ComponentProps } from "react"

export const useReactTypesQuickstart = () => {
  const pagesTranslate = useTranslations("pages")
  const pageTitleText = pagesTranslate("reactTypesQuickstart.pageTitle")
  const types = REACT_TYPES_MASTER.map((datum) => {
    const { code, descriptionKey, typeName } = datum

    return {
      code,
      description: pagesTranslate.rich(descriptionKey, {
        code: renderCodeElement,
      }),
      lang: "tsx",
      typeName,
    }
  }) satisfies ComponentProps<typeof TypeRecord>[]

  return {
    pageTitleText,
    pagesTranslate,
    types,
  }
}
