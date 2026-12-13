import { ChangeLogLink } from "./ChangeLogLink.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: ChangeLogLink,

  args: {
    children: "ChangeLogLink",
  },
} satisfies Meta<typeof ChangeLogLink>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const OnPackageDetail: Story = {
  parameters: {
    nextjs: {
      navigation: {
        pathname: "/packages/oxlint-config/",
      },
    },
  },
}

export const WithQuery: Story = {
  parameters: {
    nextjs: {
      navigation: {
        pathname: "/change-log/",
        query: {
          logType: "releases",
          page: "2",
        },
      },
    },
  },
}

export const OnPackageDetailWithPackageNameQuery: Story = {
  parameters: {
    nextjs: {
      navigation: {
        pathname: "/packages/react-types/",
        query: {
          packageName: "oxfmt-config",
          page: "2",
        },
      },
    },
  },
}
