import type { LogType } from "../../../../../../../types/LogType/LogType.ts"
import type { RadioGroupProps } from "../../../../../../ui/RadioGroup/types.ts"
import type { createTranslator, Messages } from "next-intl"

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
      }) satisfies RadioGroupProps["items"][number],
  )

  return { radioGroupItems }
}
