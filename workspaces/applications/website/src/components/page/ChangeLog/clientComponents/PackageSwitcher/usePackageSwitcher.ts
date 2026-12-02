import { useTranslations } from "next-intl"
import { useId } from "react"

import { useHandleCreator } from "../../modules/useHandleCreator/useHandleCreator.ts"
import { useCreateRadioGroupItems } from "./modules/useCreateRadioGroupItems/useCreateRadioGroupItems.ts"

export const usePackageSwitcher = () => {
  const id = useId()
  const pagesTranslate = useTranslations("pages")
  const { handleSelect } = useHandleCreator({ updateTargetKey: "packageName" })
  const { radioGroupItems } = useCreateRadioGroupItems()

  return {
    handleSelect,
    id,
    legendText: pagesTranslate("changeLog.packageSelector.description"),
    radioGroupItems,
  }
}
