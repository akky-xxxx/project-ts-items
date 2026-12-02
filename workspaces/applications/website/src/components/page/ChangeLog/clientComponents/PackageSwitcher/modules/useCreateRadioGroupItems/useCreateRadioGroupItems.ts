import { PACKAGE_MASTER } from "../../../../../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
import { SELECTORS } from "../../constants/SELECTORS/SELECTORS.ts"

import type { RadioGroup } from "../../../../../../ui/RadioGroup/RadioGroup.tsx"
import type { Selector } from "../../types.ts"
import type { ComponentProps } from "react"

export const useCreateRadioGroupItems = () => {
  const displayMap = {
    "oxfmt-config": PACKAGE_MASTER["oxfmt-config"].name,
    "oxlint-config": PACKAGE_MASTER["oxlint-config"].name,
    "react-types": PACKAGE_MASTER["react-types"].name,
  } as const satisfies Record<Selector, string>
  const radioGroupItems = SELECTORS.map(
    (selector) =>
      ({
        labelText: displayMap[selector],
        value: selector,
      }) satisfies ComponentProps<typeof RadioGroup>["items"][number],
  )

  return { radioGroupItems }
}
