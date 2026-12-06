import { PACKAGE_MASTER } from "../../../../../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"

import type { PackageName } from "../../../../../../../types/PackageName/PackageName.ts"
import type { RadioGroup } from "../../../../../../ui/RadioGroup/RadioGroup.tsx"
import type { ComponentProps } from "react"

const PACKAGE_NAMES = [
  "oxlint-config",
  "oxfmt-config",
  "react-types",
] as const satisfies PackageName[]

export const useCreateRadioGroupItems = () => {
  const displayMap = {
    "oxfmt-config": PACKAGE_MASTER["oxfmt-config"].name,
    "oxlint-config": PACKAGE_MASTER["oxlint-config"].name,
    "react-types": PACKAGE_MASTER["react-types"].name,
  } as const satisfies Record<PackageName, string>
  const radioGroupItems = PACKAGE_NAMES.map(
    (packageName) =>
      ({
        labelText: displayMap[packageName],
        value: packageName,
      }) satisfies ComponentProps<typeof RadioGroup>["items"][number],
  )

  return { radioGroupItems }
}
