import { expect, within } from "storybook/test"

import { getUserEventForStorybook } from "../../../tests/getUserEventForStorybook/getUserEventForStorybook.ts"
import meta, { Default, Unselected } from "./RadioGroup.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const testMeta = {
  ...meta,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

export const TestForInitialState: Story = {
  ...Default,
  play: async (context) => {
    const { canvasElement } = context
    const group = within(canvasElement).getByRole("group", { name: "{legendText}" })
    const groupCanvas = within(group)
    const item1 = groupCanvas.getByRole("radio", { name: "{Item 1}" })
    const item2 = groupCanvas.getByRole("radio", { name: "{Item 2}" })

    await expect(groupCanvas.getAllByRole("radio")).toHaveLength(2)
    await expect(item1).not.toBeChecked()
    await expect(item1).toHaveAttribute("name", "radioGroup")
    await expect(item1).toHaveAttribute("value", "1")
    await expect(item2).toBeChecked()
    await expect(item2).toHaveAttribute("name", "radioGroup")
    await expect(item2).toHaveAttribute("value", "2")
  },
}

export const TestForUnselectedState: Story = {
  ...Unselected,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)

    await expect(canvas.getByRole("radio", { name: "{Item 1}" })).not.toBeChecked()
    await expect(canvas.getByRole("radio", { name: "{Item 2}" })).not.toBeChecked()
  },
}

export const TestForChangeByClick: Story = {
  ...Default,
  play: async (context) => {
    const { args, canvasElement } = context
    const userEvent = await getUserEventForStorybook()
    const canvas = within(canvasElement)
    const item1 = canvas.getByRole("radio", { name: "{Item 1}" })

    await userEvent.click(item1)
    await expect(args.handleChange).toHaveBeenCalledTimes(1)
    await expect(args.handleChange).toHaveBeenCalledWith("1")
    await expect(item1).toBeChecked()
    await expect(canvas.getByRole("radio", { name: "{Item 2}" })).not.toBeChecked()
  },
}

export const TestForChangeByArrowKey: Story = {
  ...Default,
  play: async (context) => {
    const { args, canvasElement } = context
    const userEvent = await getUserEventForStorybook()
    const canvas = within(canvasElement)
    const item1 = canvas.getByRole("radio", { name: "{Item 1}" })
    const item2 = canvas.getByRole("radio", { name: "{Item 2}" })

    await userEvent.tab()
    await expect(item2).toHaveFocus()
    await userEvent.keyboard("{ArrowLeft}")
    await expect(args.handleChange).toHaveBeenCalledTimes(1)
    await expect(args.handleChange).toHaveBeenCalledWith("1")
    await expect(item1).toBeChecked()
    await expect(item1).toHaveFocus()
    await expect(item2).not.toBeChecked()
  },
}
