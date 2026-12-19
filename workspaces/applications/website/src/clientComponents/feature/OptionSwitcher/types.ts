import type { ReactNode } from "react"

type Item = {
  iconElement?: ReactNode
  labelText: string
  value: string
}
export type OptionSwitcherProps = {
  handleChange: (value: string) => void
  /** small でも項目を縦に並べる(項目の文言が長く、横に並べると潰れる場合に使う) */
  isStackedOnSmall?: boolean
  items: Item[]
  legendText: string
  selectedValue: string
}
