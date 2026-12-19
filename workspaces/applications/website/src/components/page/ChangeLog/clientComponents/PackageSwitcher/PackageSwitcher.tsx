"use client"

import { PACKAGE_MASTER } from "../../../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
import { RadioGroup } from "../../../../ui/RadioGroup/RadioGroup.tsx"
import { usePackageSwitcher } from "./usePackageSwitcher.ts"

import type { PackageName } from "../../../../../types/PackageName/PackageName.ts"
import type { FC } from "react"

type Props = {
  selectedPackageName: PackageName | undefined
}

export const PackageSwitcher: FC<Props> = (props) => {
  const { selectedPackageName = PACKAGE_MASTER["oxlint-config"].name } = props
  const { handleSelect, id, legendText, radioGroupItems } = usePackageSwitcher()

  return (
    <RadioGroup
      handleChange={handleSelect}
      name={id}
      items={radioGroupItems}
      selectedValue={selectedPackageName}
      legendText={legendText}
    />
  )
}
