import type { ChangeEventHandler } from "react"

type Item<Value extends string = string> = {
  labelText: string
  value: Value
}
export type RadioGroupProps<Value extends string = string> = {
  items: Item<Value>[]
  handleChange: (value: Value) => ChangeEventHandler
  legendText: string
  name: string
  selectedValue: Value
}
