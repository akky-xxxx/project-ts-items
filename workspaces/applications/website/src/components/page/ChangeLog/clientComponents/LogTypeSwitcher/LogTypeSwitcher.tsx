"use client"

import { RadioGroup } from "../../../../ui/RadioGroup/RadioGroup.tsx"
import { useLogTypeSwitcher } from "./useLogTypeSwitcher.ts"

import type { LogType } from "../../types.ts"
import type { FC } from "react"

const DEFAULT_LOG_TYPE = "commits" satisfies LogType

type Props = {
  selectedLogType: string | undefined
}

export const LogTypeSwitcher: FC<Props> = (props) => {
  const { selectedLogType = DEFAULT_LOG_TYPE } = props
  const { handleSelect, id, legendText, radioGroupItems } = useLogTypeSwitcher()

  return (
    <RadioGroup
      handleChange={handleSelect}
      name={id}
      items={radioGroupItems}
      selectedValue={selectedLogType}
      legendText={legendText}
    />
  )
}
