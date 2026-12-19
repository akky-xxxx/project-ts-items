import { PROJECT_NAME } from "../../../../../constants/PROJECT_NAME/PROJECT_NAME.ts"
import { SORTED_PACKAGES_AS_DISPLAY_ORDER } from "../../../../../constants/SORTED_PACKAGES_AS_DISPLAY_ORDER/SORTED_PACKAGES_AS_DISPLAY_ORDER.ts"

import type { OptionSwitcherProps } from "../../../OptionSwitcher/types.ts"

export const PACKAGE_ITEMS = SORTED_PACKAGES_AS_DISPLAY_ORDER.map((packageName) => {
  const { name } = packageName

  return {
    labelText: `${PROJECT_NAME}/${name}`,
    value: name,
  } satisfies OptionSwitcherProps["items"][number]
})
