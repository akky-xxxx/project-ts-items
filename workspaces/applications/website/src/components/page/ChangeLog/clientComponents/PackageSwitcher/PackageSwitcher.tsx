"use client"

import { RadioGroup } from "../../../../ui/RadioGroup/RadioGroup.tsx"
import { usePackageSwitcher } from "./usePackageSwitcher.ts"

import type { packageNameSchema } from "../../../../../schemas/packageNameSchema/packageNameSchema.ts"
import type { PackageName } from "../../../../../types/PackageName/PackageName.ts"
import type { FC } from "react"
import type * as z from "zod/mini"

const DEFAULT_PACKAGE_NAME = "oxlint-config" satisfies z.output<typeof packageNameSchema>

type Props = {
  selectedPackageName: PackageName | undefined
}

export const PackageSwitcher: FC<Props> = (props) => {
  const { selectedPackageName = DEFAULT_PACKAGE_NAME } = props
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
