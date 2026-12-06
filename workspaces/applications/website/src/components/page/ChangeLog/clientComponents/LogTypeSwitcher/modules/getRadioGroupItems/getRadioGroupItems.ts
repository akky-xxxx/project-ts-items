import type { LogType } from "../../../../../../../types/LogType/LogType.ts"
import type { RadioGroup } from "../../../../../../ui/RadioGroup/RadioGroup.tsx"
import type { createTranslator, Messages } from "next-intl"
import type { ComponentProps } from "react"

const LOG_TYPES = ["commits", "releases"] as const satisfies LogType[]

type Input = {
  pagesTranslate: ReturnType<typeof createTranslator<Messages, "pages">>
}

export const getRadioGroupItems = (input: Input) => {
  const { pagesTranslate } = input
  const displayMap = {
    commits: pagesTranslate("changeLog.logTypeSelector.commits"),
    releases: pagesTranslate("changeLog.logTypeSelector.releases"),
  } as const satisfies Record<LogType, string>

  const radioGroupItems = LOG_TYPES.map(
    (logType) =>
      ({
        labelText: displayMap[logType],
        value: logType,
      }) satisfies ComponentProps<typeof RadioGroup>["items"][number],
  )

  return { radioGroupItems }
}
