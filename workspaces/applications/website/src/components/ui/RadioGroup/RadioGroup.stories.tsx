import { fn } from "storybook/test"

import { RadioGroup } from "./RadioGroup.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: RadioGroup,

  args: {
    handleChange: fn(),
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
    selectedValue: "2",
  },
} satisfies Meta<typeof RadioGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
