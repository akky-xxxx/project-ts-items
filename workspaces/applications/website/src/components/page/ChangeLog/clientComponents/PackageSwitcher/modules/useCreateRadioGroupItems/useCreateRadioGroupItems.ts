import { SORTED_PACKAGES_AS_DISPLAY_ORDER } from "../../../../../../../constants/SORTED_PACKAGES_AS_DISPLAY_ORDER/SORTED_PACKAGES_AS_DISPLAY_ORDER.ts"

import type { RadioGroupProps } from "../../../../../../ui/RadioGroup/types.ts"

const PACKAGE_NAMES = SORTED_PACKAGES_AS_DISPLAY_ORDER.map(({ name }) => name)

export const useCreateRadioGroupItems = () => {
  const radioGroupItems = PACKAGE_NAMES.map(
    (packageName) =>
      ({
        labelText: packageName,
        value: packageName,
      }) satisfies RadioGroupProps["items"][number],
  )

  return { radioGroupItems }
}
