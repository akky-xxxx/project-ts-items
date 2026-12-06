import { expect, within } from "storybook/test"

import meta, { En, Ja } from "./OxfmtConfigConfigurationList.stories.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const testMeta = {
  ...meta,
  tags: ["!dev", "!autodocs"],
} satisfies Meta<typeof meta.component>

export default testMeta

type Story = StoryObj<typeof testMeta>

const getLinkEntries = (canvasElement: HTMLElement) => {
  const canvas = within(canvasElement)
  return canvas
    .getAllByRole("link")
    .map((element) => [element.textContent, element.getAttribute("href")])
}

export const TestForHeadingStructure: Story = {
  ...En,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const heading1Texts = canvas
      .getAllByRole("heading", { level: 1 })
      .map((element) => element.textContent)
    const heading2Texts = canvas
      .getAllByRole("heading", { level: 2 })
      .map((element) => element.textContent)
    await expect(heading1Texts).toStrictEqual(["Configuration list"])
    await expect(heading2Texts).toStrictEqual([
      "Base config",
      "React config",
      "Next config",
      "Vitest config",
      "Storybook config",
    ])
  },
}

export const TestForPageDescriptionParagraph: Story = {
  ...En,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    const descriptionElement = canvas.getByText(/List of published configurations/u).closest("p")
    await expect(descriptionElement).not.toBeNull()
  },
}

export const TestForConfigDescriptions: Story = {
  ...En,
  play: async (context) => {
    const { canvasElement } = context
    const canvas = within(canvasElement)
    await expect(canvas.getByText("Configuration for TypeScript projects.")).toBeInTheDocument()
    await expect(canvas.getByText("Configuration for React projects.")).toBeInTheDocument()
    await expect(canvas.getByText("Configuration for Next.js projects.")).toBeInTheDocument()
    await expect(canvas.getByText("Relaxes overly strict rules for Storybook.")).toBeInTheDocument()
    await expect(canvas.getByText("Relaxes overly strict rules for Vitest.")).toBeInTheDocument()
  },
}

export const TestForConfigLinks: Story = {
  ...En,
  play: async (context) => {
    const { canvasElement } = context
    await expect(getLinkEntries(canvasElement)).toStrictEqual([
      [
        "Links to Base config rules",
        "/en/packages/oxlint-config/configuration-list/base-config-rules/",
      ],
      [
        "Links to React config rules",
        "/en/packages/oxlint-config/configuration-list/react-config-rules/",
      ],
      [
        "Links to Next config rules",
        "/en/packages/oxlint-config/configuration-list/next-config-rules/",
      ],
      [
        "Links to Vitest config rules",
        "/en/packages/oxlint-config/configuration-list/vitest-config-rules/",
      ],
      [
        "Links to Storybook config rules",
        "/en/packages/oxlint-config/configuration-list/storybook-config-rules/",
      ],
    ])
  },
}

export const TestForConfigLinksJa: Story = {
  ...Ja,
  play: async (context) => {
    const { canvasElement } = context
    await expect(getLinkEntries(canvasElement)).toStrictEqual([
      [
        "Base config の詳細はこちら",
        "/ja/packages/oxlint-config/configuration-list/base-config-rules/",
      ],
      [
        "React config の詳細はこちら",
        "/ja/packages/oxlint-config/configuration-list/react-config-rules/",
      ],
      [
        "Next config の詳細はこちら",
        "/ja/packages/oxlint-config/configuration-list/next-config-rules/",
      ],
      [
        "Vitest config の詳細はこちら",
        "/ja/packages/oxlint-config/configuration-list/vitest-config-rules/",
      ],
      [
        "Storybook config の詳細はこちら",
        "/ja/packages/oxlint-config/configuration-list/storybook-config-rules/",
      ],
    ])
  },
}
