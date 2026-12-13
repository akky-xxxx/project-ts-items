import { expect, within } from "storybook/test"

import meta, {
  Default,
  OnPackageDetail,
  OnPackageDetailWithPackageNameQuery,
  WithQuery,
} from "./ChangeLogLink.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const testMeta = {
  ...meta,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

export const TestForHrefWithoutQuery: Story = {
  ...Default,
  play: async (context) => {
    const { canvasElement } = context
    const linkElement = within(canvasElement).getByRole("link", { name: "ChangeLogLink" })
    await expect(linkElement).toHaveAttribute("href", "/en/change-log/")
  },
}

export const TestForHrefOnPackageDetail: Story = {
  ...OnPackageDetail,
  play: async (context) => {
    const { canvasElement } = context
    const linkElement = within(canvasElement).getByRole("link", { name: "ChangeLogLink" })
    await expect(linkElement).toHaveAttribute("href", "/en/change-log/?packageName=oxlint-config")
  },
}

export const TestForHrefKeepsQuery: Story = {
  ...WithQuery,
  play: async (context) => {
    const { canvasElement } = context
    const linkElement = within(canvasElement).getByRole("link", { name: "ChangeLogLink" })
    await expect(linkElement).toHaveAttribute("href", "/en/change-log/?logType=releases&page=2")
  },
}

export const TestForHrefOverridesPackageNameQuery: Story = {
  ...OnPackageDetailWithPackageNameQuery,
  play: async (context) => {
    const { canvasElement } = context
    const linkElement = within(canvasElement).getByRole("link", { name: "ChangeLogLink" })
    await expect(linkElement).toHaveAttribute(
      "href",
      "/en/change-log/?packageName=react-types&page=2",
    )
  },
}
