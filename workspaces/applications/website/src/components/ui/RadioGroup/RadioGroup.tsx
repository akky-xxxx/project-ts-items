import { Radio } from "../Radio/Radio.tsx"

import type { ChangeEventHandler, FC } from "react"

import styles from "./radioGroup.module.css"

type Item = {
  labelText: string
  value: string
}
type Props = {
  items: Item[]
  handleChange: (value: string) => ChangeEventHandler
  legendText: string
  selectedValue: string
}

export const RadioGroup: FC<Props> = (props) => {
  const { handleChange, items, legendText, selectedValue } = props

  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>{legendText}</legend>

      <ul className={styles.ul}>
        {items.map((item) => {
          const { labelText, value } = item

          return (
            <li key={value} className={styles.li}>
              <Radio
                checked={value === selectedValue}
                labelText={labelText}
                name="base"
                onChange={handleChange(value)}
                value={value}
              />
            </li>
          )
        })}
      </ul>
    </fieldset>
  )
}
