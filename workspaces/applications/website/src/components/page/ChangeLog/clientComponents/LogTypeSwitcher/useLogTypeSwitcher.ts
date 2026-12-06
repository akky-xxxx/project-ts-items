import { useTranslations } from "next-intl"
import { useId } from "react"

import { useGetHandler } from "../../modules/useGetHandler/useGetHandler.ts"
import { getRadioGroupItems } from "./modules/getRadioGroupItems/getRadioGroupItems.ts"

export const useLogTypeSwitcher = () => {
  const id = useId()
  const pagesTranslate = useTranslations("pages")
  const { handleSelect } = useGetHandler({ updateTargetKey: "logType" })
  const { radioGroupItems } = getRadioGroupItems({ pagesTranslate })

  return {
    handleSelect,
    id,
    legendText: pagesTranslate("changeLog.logTypeSelector.description"),
    radioGroupItems,
  }
}
