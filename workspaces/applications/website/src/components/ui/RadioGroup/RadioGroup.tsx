import { Radio } from "./components/ui/Radio/Radio.tsx"

import type { RadioGroupProps } from "./types.ts"
import type { ReactNode } from "react"

import styles from "./radioGroup.module.css"

export const RadioGroup = <Value extends string>(props: RadioGroupProps<Value>): ReactNode => {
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
