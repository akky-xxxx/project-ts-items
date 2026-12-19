"use client"

import { useCallback, useId } from "react"

import { CheckedIcon } from "../../../components/icons/CheckedIcon/CheckedIcon.tsx"

import type { OptionSwitcherProps } from "./types.ts"
import type { ChangeEvent, FC } from "react"

import styles from "./optionSwitcher.module.css"

export const OptionSwitcher: FC<OptionSwitcherProps> = (props) => {
  const { handleChange, isStackedOnSmall = false, items, legendText, selectedValue } = props
  const name = useId()
  const onChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      handleChange(event.currentTarget.value)
      event.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover()
    },
    [handleChange],
  )

  const ulClasses = [styles.ul, isStackedOnSmall && styles.isStackedOnSmall]
    .filter(Boolean)
    .join(" ")

  return (
    <fieldset className={styles.root}>
      <legend className={styles.legend}>{legendText}</legend>

      <ul className={ulClasses}>
        {items.map((item) => {
          const isChecked = selectedValue === item.value

          return (
            <li key={item.value}>
              <label className={styles.label}>
                {item.iconElement}

                {item.labelText}

                <input
                  autoFocus={isChecked}
                  className="visuallyHidden"
                  checked={isChecked}
                  type="radio"
                  name={name}
                  onChange={onChange}
                  value={item.value}
                />

                <div className={styles.checkedIconWrapper}>{isChecked && <CheckedIcon />}</div>
              </label>
            </li>
          )
        })}
      </ul>
    </fieldset>
  )
}
