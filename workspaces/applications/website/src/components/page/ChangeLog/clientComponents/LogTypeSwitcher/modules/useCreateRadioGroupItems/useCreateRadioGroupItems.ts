import { SELECTORS } from "../../constants/SELECTORS/SELECTORS.ts"

import type { RadioGroup } from "../../../../../../ui/RadioGroup/RadioGroup.tsx"
import type { LogType } from "../../../../types.ts"
import type { createTranslator, Messages } from "next-intl"
import type { ComponentProps } from "react"

type Input = {
  pagesTranslate: ReturnType<typeof createTranslator<Messages, "pages">>
}

export const useCreateRadioGroupItems = (input: Input) => {
  const { pagesTranslate } = input
  const displayMap = {
    commits: pagesTranslate("changeLog.logTypeSelector.commits"),
    releases: pagesTranslate("changeLog.logTypeSelector.releases"),
  } as const satisfies Record<LogType, string>

  const radioGroupItems = SELECTORS.map(
    (selector) =>
      ({
        labelText: displayMap[selector],
        value: selector,
      }) satisfies ComponentProps<typeof RadioGroup>["items"][number],
  )

  return { radioGroupItems }
}
