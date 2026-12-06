import { Radio } from "../Radio/Radio.tsx"

import type { ChangeEventHandler, ReactNode } from "react"

import styles from "./radioGroup.module.css"

type Item<Value extends string> = {
  labelText: string
  value: Value
}
type Props<Value extends string> = {
  items: Item<Value>[]
  handleChange: (value: Value) => ChangeEventHandler
  legendText: string
  name: string
  selectedValue: Value
}

export const RadioGroup = <Value extends string>(props: Props<Value>): ReactNode => {
  const { handleChange, items, legendText, name, selectedValue } = props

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
                name={name}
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
