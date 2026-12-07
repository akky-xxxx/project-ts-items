"use client"

import { LANGUAGE_ITEMS } from "../../../constants/LANGUAGE_ITEMS/LANGUAGE_ITEMS.ts"
import { useTool } from "../../../utilities/useTool/useTool.ts"
import { OptionSwitcher } from "../OptionSwitcher/OptionSwitcher.tsx"

import type { Theme } from "../../../types/Theme/Theme.ts"
import type { FC } from "react"

import styles from "./menuModalTool.module.css"

type Props = {
  theme: Theme
}

export const MenuModalTool: FC<Props> = (props) => {
  const {
    languageLegendText,
    localTheme,
    locale,
    selectLanguage,
    selectTheme,
    themeItems,
    themeLegendText,
  } = useTool(props)

  return (
    <ul className={styles.root}>
      <li>
        <OptionSwitcher
          handleChange={selectLanguage}
          items={LANGUAGE_ITEMS}
          legendText={languageLegendText}
          selectedValue={locale}
        />
      </li>

      <li>
        <OptionSwitcher
          handleChange={selectTheme}
          items={themeItems}
          legendText={themeLegendText}
          selectedValue={localTheme}
        />
      </li>
    </ul>
  )
}
