import { useTranslations } from "next-intl"
import { useId } from "react"

import { useHandleCreator } from "../../modules/useHandleCreator/useHandleCreator.ts"
import { useCreateRadioGroupItems } from "./modules/useCreateRadioGroupItems/useCreateRadioGroupItems.ts"

export const useLogTypeSwitcher = () => {
  const id = useId()
  const pagesTranslate = useTranslations("pages")
  const { handleSelect } = useHandleCreator({ updateTargetKey: "logType" })
  const { radioGroupItems } = useCreateRadioGroupItems({ pagesTranslate })

  return {
    handleSelect,
    id,
    legendText: pagesTranslate("changeLog.logTypeSelector.description"),
    radioGroupItems,
  }
}
