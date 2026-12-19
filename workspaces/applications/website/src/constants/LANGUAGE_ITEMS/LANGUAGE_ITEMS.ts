import type { OptionSwitcherProps } from "../../clientComponents/feature/OptionSwitcher/types.ts"
import type { Locale } from "../../i18n/types/Locale/Locale.ts"

export const LANGUAGE_ITEMS = [
  {
    labelText: "English",
    value: "en" satisfies Locale,
  },
  {
    labelText: "日本語",
    value: "ja" satisfies Locale,
  },
] as const satisfies OptionSwitcherProps["items"]
