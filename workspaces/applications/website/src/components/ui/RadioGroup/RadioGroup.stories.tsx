import { useCallback, useState } from "react"
import { fn } from "storybook/test"

import { RadioGroup } from "./RadioGroup.tsx"

import type { RadioGroupProps } from "./types.ts"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ChangeEvent, FC } from "react"

const Renderer: FC<RadioGroupProps> = (props) => {
  const { handleChange, selectedValue } = props
  const [currentValue, setCurrentValue] = useState(selectedValue)
  /** RadioGroup は描画時に全項目分 handleChange(value) を呼ぶため、変更時にだけ args.handleChange を呼ぶよう包む */
  const handleChangeWithState = useCallback(
    (value: string) => (event: ChangeEvent) => {
      handleChange(value)(event)
      setCurrentValue(value)
    },
    [handleChange],
  )

  return <RadioGroup {...props} handleChange={handleChangeWithState} selectedValue={currentValue} />
}

const meta = {
  component: RadioGroup,

  argTypes: {
    handleChange: { description: "選択時のハンドラを返す関数(選択された項目の value を受け取る)" },
    items: { description: "選択肢の一覧" },
    legendText: { description: "グループの見出し(legend)" },
    name: { description: "各 radio の input の name 属性" },
    selectedValue: { description: "選択中の項目の value" },
  },
  args: {
    handleChange: fn<RadioGroupProps["handleChange"]>(() => fn()),
    items: [
      {
        labelText: "{Item 1}",
        value: "1",
      },
      {
        labelText: "{Item 2}",
        value: "2",
      },
    ],
    legendText: "{legendText}",
    name: "radioGroup",
    selectedValue: "2",
  },
  /** Controls パネルで selectedValue を変えたときに Renderer の state を作り直すため、key に selectedValue を渡す */
  render: (args) => <Renderer key={args.selectedValue} {...args} />,
} satisfies Meta<typeof RadioGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Unselected: Story = {
  args: {
    selectedValue: "",
  },
}

export const ThreeItems: Story = {
  args: {
    items: [
      {
        labelText: "{Item 1}",
        value: "1",
      },
      {
        labelText: "{Item 2}",
        value: "2",
      },
      {
        labelText: "{Item 3}",
        value: "3",
      },
    ],
  },
}
