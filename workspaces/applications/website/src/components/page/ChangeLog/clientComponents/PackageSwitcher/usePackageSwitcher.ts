import { useTranslations } from "next-intl"
import { useId } from "react"

import { useGetHandler } from "../../modules/useGetHandler/useGetHandler.ts"
import { useCreateRadioGroupItems } from "./modules/useCreateRadioGroupItems/useCreateRadioGroupItems.ts"

export const usePackageSwitcher = () => {
  const id = useId()
  const pagesTranslate = useTranslations("pages")
  const { handleSelect } = useGetHandler({ updateTargetKey: "packageName" })
  const { radioGroupItems } = useCreateRadioGroupItems()

  return {
    handleSelect,
    id,
    legendText: pagesTranslate("changeLog.packageSelector.description"),
    radioGroupItems,
  }
}
