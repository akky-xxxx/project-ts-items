import { useTranslations } from "next-intl"

import { useLocale } from "./modules/useLocale/useLocale.ts"
import { useTheme } from "./modules/useTheme/useTheme.tsx"

import type { Theme } from "../../types/Theme/Theme.ts"

type Input = {
  theme: Theme
}

export const useTool = (input: Input) => {
  const { theme } = input
  const headerTranslate = useTranslations("header")
  const { currentThemeIcon, localTheme, selectTheme, themeItems } = useTheme({
    darkThemeText: headerTranslate("theme.dark"),
    lightThemeText: headerTranslate("theme.light"),
    systemThemeText: headerTranslate("theme.system"),
    theme,
  })
  const { currentLanguageName, locale, selectLanguage } = useLocale()

  return {
    currentLanguageName,
    currentThemeIcon,
    languageLegendText: headerTranslate("language"),
    localTheme,
    locale,
    selectLanguage,
    selectTheme,
    themeItems,
    themeLegendText: headerTranslate("theme.legend"),
  }
}
